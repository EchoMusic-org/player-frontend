// 插件通用 WebGPU 运行时组件：统一设备/上下文生命周期、引用计数、空闲回收与丢失通知。
// 供插件内任意视觉预设直接通过 WebGPU 渲染使用（默认对齐 kgwave 官方设备缓存与回退口径）。
// 全局暴露 window.MineradioWebGPU；在 CommonJS 环境下同时导出以便单元测试。
(function (global) {
  'use strict';

  // 与官方一致的软渲染适配器识别正则。
  var SOFTWARE_ADAPTER_RE = /swiftshader|llvmpipe|microsoft basic render|software|warp/i;
  // 与官方一致的共享设备空闲回收时长（30 秒）。
  var DEFAULT_IDLE_TIMEOUT_MS = 30000;
  var RENDER_ATTACHMENT_USAGE = (typeof GPUTextureUsage !== 'undefined' && GPUTextureUsage.RENDER_ATTACHMENT) || 16;

  var pool = {
    entry: null,
    pending: null,
    refs: 0,
    idleTimer: null,
    idleTimeoutMs: DEFAULT_IDLE_TIMEOUT_MS,
    disabled: false,
    disabledReason: '',
    destroyedDevices: typeof WeakSet !== 'undefined' ? new WeakSet() : null,
  };

  function markDeviceDestroyed(device) {
    if (pool.destroyedDevices && device) pool.destroyedDevices.add(device)
  }

  function isDeviceDestroyed(device) {
    return !!(pool.destroyedDevices && device && pool.destroyedDevices.has(device))
  }

  function clearIdleTimer() {
    if (pool.idleTimer !== null) {
      clearTimeout(pool.idleTimer)
      pool.idleTimer = null
    }
  }

  function destroyEntryDevice(entry) {
    if (!entry || !entry.device || isDeviceDestroyed(entry.device)) return
    markDeviceDestroyed(entry.device)
    try {
      entry.device.destroy()
    } catch {}
  }

  // 引用归零后延迟回收共享设备，再次 acquire 可直接复用热设备。
  function scheduleIdleDestroy() {
    clearIdleTimer()
    if (!pool.entry || pool.refs > 0) return
    pool.idleTimer = setTimeout(function () {
      pool.idleTimer = null
      if (pool.refs > 0 || !pool.entry) return
      var stale = pool.entry
      pool.entry = null
      destroyEntryDevice(stale)
      // 通知仍持有旧 entry 引用但未及时释放的订阅者无意义（引用计数已归零，租约均已释放）。
      stale._listeners.clear()
    }, Math.max(0, pool.idleTimeoutMs))
  }

  function acquireRef() {
    pool.refs += 1
    clearIdleTimer()
    var released = false
    return {
      release: function release() {
        if (released) return
        released = true
        pool.refs = Math.max(0, pool.refs - 1)
        if (pool.refs === 0) scheduleIdleDestroy()
      },
      isReleased: function isReleased() {
        return released
      },
    }
  }

  function notifyLost(entry, reason) {
    if (entry._notifiedLost) return
    entry._notifiedLost = true
    entry._lostReason = reason
    var callbacks = Array.from(entry._listeners)
    for (var i = 0; i < callbacks.length; i++) {
      try {
        callbacks[i](reason)
      } catch (err) {
        console.warn('[MineradioWebGPU] onLost 回调异常', err)
      }
    }
  }

  // 创建一份官方 gpuCtx 结构的设备上下文（device/format/limits/adapterInfo/onLost）。
  function buildGpuContext(gpu, adapter, device, pooled) {
    var format = gpu.getPreferredCanvasFormat()
    var rawInfo = adapter.info || device.adapterInfo || null
    var listeners = new Set()
    var entry = {
      adapter: adapter,
      device: device,
      format: format,
      maxTextureDimension2D: (device.limits && device.limits.maxTextureDimension2D) || 8192,
      adapterInfo: {
        vendor: (rawInfo && rawInfo.vendor) || 'unknown',
        architecture: (rawInfo && rawInfo.architecture) || 'unknown',
        device: (rawInfo && rawInfo.device) || '',
        description: (rawInfo && rawInfo.description) || '',
      },
      _pooled: !!pooled,
      _listeners: listeners,
      _notifiedLost: false,
      _lostReason: '',
      onLost: function onLost(cb) {
        if (typeof cb !== 'function') return function () {}
        if (entry._notifiedLost) {
          var reason = entry._lostReason || 'device-lost'
          Promise.resolve().then(function () {
            try {
              cb(reason)
            } catch (err) {
              console.warn('[MineradioWebGPU] onLost 回调异常', err)
            }
          })
          return function () {}
        }
        listeners.add(cb)
        return function () {
          listeners.delete(cb)
        }
      },
    }

    var handleFatal = function (reason) {
      // 已被主动销毁的设备忽略丢失回调。
      if (isDeviceDestroyed(device)) return
      var message = String(reason || 'device-lost')
      if (pooled) {
        pool.disabled = true
        pool.disabledReason = message
        if (pool.entry === entry) pool.entry = null
      }
      notifyLost(entry, message)
    }

    if (typeof device.addEventListener === 'function') {
      device.addEventListener('uncapturederror', function (e) {
        var msg = (e && e.error && e.error.message) || 'webgpu-uncaptured-error'
        handleFatal(msg)
      })
    }
    if (device.lost && typeof device.lost.then === 'function') {
      device.lost.then(function (info) {
        var msg = (info && (info.message || info.reason)) || 'device-lost'
        handleFatal(msg)
      }).catch(function () {})
    }
    return entry
  }

  function createGpuContextAsync(options, pooled) {
    var gpu = typeof navigator !== 'undefined' ? navigator.gpu : null
    if (!gpu || typeof gpu.requestAdapter !== 'function') {
      return Promise.resolve(null)
    }
    return (async function () {
      try {
        var adapter = options && options.powerPreference
          ? await gpu.requestAdapter({ powerPreference: options.powerPreference })
          : await gpu.requestAdapter()
        if (!adapter) return null

        var features = []
        if (adapter.features && adapter.features.has && adapter.features.has('rg11b10ufloat-renderable')) {
          features.push('rg11b10ufloat-renderable')
        }
        if (options && Array.isArray(options.requiredFeatures)) {
          for (var i = 0; i < options.requiredFeatures.length; i++) {
            var f = options.requiredFeatures[i]
            if (f && features.indexOf(f) < 0 && adapter.features && adapter.features.has(f)) features.push(f)
          }
        }
        var device = features.length > 0
          ? await adapter.requestDevice({ requiredFeatures: features })
          : await adapter.requestDevice()
        return buildGpuContext(gpu, adapter, device, pooled)
      } catch (err) {
        console.warn('[MineradioWebGPU] 设备初始化失败', err)
        return null
      }
    })()
  }

  // 基于某份 gpuCtx entry 包装出带 release() 的租约对象；自身字段也可直接作为 gpuCtx 传给渲染器。
  function makeLease(entry, releaseFn, releaseExtra) {
    var released = false
    var lease = {
      adapter: entry.adapter,
      device: entry.device,
      format: entry.format,
      maxTextureDimension2D: entry.maxTextureDimension2D,
      adapterInfo: entry.adapterInfo,
      onLost: entry.onLost,
      release: function release() {
        if (released) return
        released = true
        try {
          releaseFn()
        } finally {
          if (releaseExtra) releaseExtra()
        }
      },
      isReleased: function isReleased() {
        return released
      },
      toGpuContext: function toGpuContext() {
        return {
          device: entry.device,
          format: entry.format,
          maxTextureDimension2D: entry.maxTextureDimension2D,
          adapterInfo: entry.adapterInfo,
          onLost: entry.onLost,
        }
      },
    }
    return lease
  }

  /**
   * 获取一份共享（默认）或独立 WebGPU 设备租约。
   * options: { requiredFeatures?: string[], powerPreference?: string, forceNew?: boolean, idleTimeoutMs?: number }
   * 返回 Lease 或 null（不可用/初始化失败）；用完后必须调用 lease.release()。
   */
  function acquire(options) {
    options = options || {}
    if (typeof navigator === 'undefined' || !navigator.gpu) return Promise.resolve(null)

    var extraFeatures = Array.isArray(options.requiredFeatures) ? options.requiredFeatures : []
    // 需要非池化特性或显式 forceNew 时返回独立设备租约，引用释放即销毁。
    if (options.forceNew || extraFeatures.length > 0) {
      return createGpuContextAsync(options, false).then(function (entry) {
        if (!entry) return null
        var destroyOnce = function () { destroyEntryDevice(entry) }
        return makeLease(entry, destroyOnce, null)
      })
    }

    if (pool.disabled) return Promise.resolve(null)
    if (typeof options.idleTimeoutMs === 'number' && isFinite(options.idleTimeoutMs) && pool.refs === 0) {
      pool.idleTimeoutMs = Math.max(0, options.idleTimeoutMs)
    }

    var handle = acquireRef()
    var release = handle.release
    if (pool.entry && !pool.entry._notifiedLost) {
      return Promise.resolve(makeLease(pool.entry, release, null))
    }

    if (!pool.pending) {
      pool.pending = createGpuContextAsync(options, true).then(function (entry) {
        pool.pending = null
        if (!entry) {
          pool.disabled = true
          pool.disabledReason = 'WebGPU adapter/device unavailable'
          return null
        }
        // 若期间已被禁用（例如初始化中发生其他致命错误），仍交给当前租约使用而不入池。
        if (pool.disabled || pool.refs === 0) {
          if (pool.refs === 0 && !pool.disabled) {
            pool.entry = entry
            scheduleIdleDestroy()
            return entry
          }
          // 没有任何有效租约持有时直接销毁。
          destroyEntryDevice(entry)
          return null
        }
        pool.entry = entry
        return entry
      })
    }

    var pendingPromise = pool.pending
    return pendingPromise.then(function (entry) {
      // 若在等待初始化期间本调用方已主动释放引用，不再补发已失效租约。
      if (!entry || pool.disabled || handle.isReleased()) {
        release()
        return null
      }
      return makeLease(entry, release, null)
    })
  }

  function isSupported() {
    return !!(typeof navigator !== 'undefined' && navigator.gpu && !pool.disabled)
  }

  function getUnsupportedReason() {
    if (typeof navigator === 'undefined' || !navigator.gpu) return 'navigator.gpu unavailable'
    return pool.disabled ? (pool.disabledReason || 'webgpu-disabled') : null
  }

  // 与官方 Lt 一致的软渲染适配器判定。
  function isSoftwareAdapter(adapter, adapterInfo) {
    if (!adapter && !adapterInfo) return false
    if (adapter && adapter.isFallbackAdapter === true) return true
    var info = adapterInfo || (adapter && adapter.info) || {}
    var text = [
      info.vendor || '',
      info.architecture || '',
      info.device || '',
      info.description || '',
    ].join(' ')
    return SOFTWARE_ADAPTER_RE.test(text)
  }

  // 调试/手动重试时清除池级禁用标记（已有租约不受影响）。
  function resetAvailability() {
    if (pool.refs === 0) pool.disabled = false
    if (pool.refs === 0) pool.disabledReason = ''
  }

  function getPoolState() {
    return {
      refs: pool.refs,
      active: !!pool.entry,
      pending: !!pool.pending,
      idlePending: pool.idleTimer !== null,
      disabled: pool.disabled,
      disabledReason: pool.disabledReason || null,
      idleTimeoutMs: pool.idleTimeoutMs,
    }
  }

  /**
   * 通用 WebGPU 画布 Surface：封装 context 配置、物理像素尺寸钳制、可选 4x MSAA 与深度附件。
   * 与官方 ut 接口对齐，可直接用 gpuCtx（或 Lease）的 device/format/maxTextureDimension2D。
   */
  function createSurface(canvas, gpuCtx, options) {
    if (!canvas || typeof canvas.getContext !== 'function') throw new Error('WebGPU surface canvas 无效')
    if (!gpuCtx || !gpuCtx.device) throw new Error('WebGPU surface 需要有效的 device')
    options = options || {}
    var ctx = canvas.getContext('webgpu')
    if (!ctx) throw new Error('WebGPU canvas context unavailable')

    var device = gpuCtx.device
    var format = gpuCtx.format || (typeof navigator !== 'undefined' && navigator.gpu
      ? navigator.gpu.getPreferredCanvasFormat()
      : 'bgra8unorm')
    var maxDim = gpuCtx.maxTextureDimension2D || (device.limits && device.limits.maxTextureDimension2D) || 8192
    var alphaMode = options.alphaMode === 'opaque' ? 'opaque' : 'premultiplied'
    var width = 0
    var height = 0
    var sampleCount = 1
    var hasDepth = false
    var configured = false
    var msaaTexture = null
    var msaaView = null
    var depthTexture = null
    var depthView = null
    var destroyed = false

    function destroyAttachments() {
      if (msaaTexture) {
        try { msaaTexture.destroy() } catch {}
        msaaTexture = null
        msaaView = null
      }
      if (depthTexture) {
        try { depthTexture.destroy() } catch {}
        depthTexture = null
        depthView = null
      }
    }

    function configure(physicalWidth, physicalHeight, nextSampleCount, nextHasDepth, nextAlphaMode) {
      if (destroyed) return false
      var w = Math.max(1, Math.min(maxDim, Math.floor(Number(physicalWidth) || 1)))
      var h = Math.max(1, Math.min(maxDim, Math.floor(Number(physicalHeight) || 1)))
      var sc = nextSampleCount === 4 ? 4 : 1
      var depth = !!nextHasDepth
      var am = nextAlphaMode === 'opaque' || nextAlphaMode === 'premultiplied' ? nextAlphaMode : alphaMode
      if (configured && w === width && h === height && sc === sampleCount && depth === hasDepth && am === alphaMode) {
        return false
      }
      var sizeOrSampleChanged = !configured || w !== width || h !== height || sc !== sampleCount || depth !== hasDepth
      width = w
      height = h
      sampleCount = sc
      hasDepth = depth
      alphaMode = am
      configured = true
      if (canvas.width !== w) canvas.width = w
      if (canvas.height !== h) canvas.height = h
      ctx.configure({
        device: device,
        format: format,
        alphaMode: am,
        usage: RENDER_ATTACHMENT_USAGE,
      })
      if (sizeOrSampleChanged) {
        destroyAttachments()
        if (sc === 4) {
          msaaTexture = device.createTexture({
            label: 'webgpu-surface-msaa',
            size: [w, h, 1],
            sampleCount: 4,
            format: format,
            usage: RENDER_ATTACHMENT_USAGE,
          })
          msaaView = msaaTexture.createView()
        }
        if (depth) {
          depthTexture = device.createTexture({
            label: 'webgpu-surface-depth',
            size: [w, h, 1],
            format: 'depth24plus',
            usage: RENDER_ATTACHMENT_USAGE,
          })
          depthView = depthTexture.createView()
        }
      }
      return true
    }

    function resizeCss(cssWidth, cssHeight, opts) {
      opts = opts || {}
      var dpr = opts.dpr != null ? opts.dpr : (options.dpr != null ? options.dpr : (global.devicePixelRatio || 1))
      var w = Math.max(1, Math.round((Number(cssWidth) || canvas.clientWidth || 1) * dpr))
      var h = Math.max(1, Math.round((Number(cssHeight) || canvas.clientHeight || 1) * dpr))
      return configure(
        w,
        h,
        opts.sampleCount != null ? opts.sampleCount : (options.sampleCount || 1),
        opts.withDepth != null ? opts.withDepth : !!options.withDepth,
        opts.alphaMode || alphaMode,
      )
    }

    function destroy() {
      if (destroyed) return
      destroyed = true
      destroyAttachments()
      try {
        if (typeof ctx.unconfigure === 'function') ctx.unconfigure()
      } catch {}
    }

    return {
      canvas: canvas,
      context: ctx,
      device: device,
      format: format,
      get width() { return width },
      get height() { return height },
      get sampleCount() { return sampleCount },
      get msaaTexture() { return msaaTexture },
      get msaaView() { return msaaView },
      get depthTexture() { return depthTexture },
      get depthView() { return depthView },
      configure: configure,
      resizeCss: resizeCss,
      getCurrentTexture: function () { return ctx.getCurrentTexture() },
      destroy: destroy,
      dispose: destroy,
    }
  }

  // 编译 WGSL 着色器并检查编译诊断，存在 error 诊断时抛出聚合错误。
  async function createShaderModule(device, code, label) {
    var module = device.createShaderModule({ label: label || 'webgpu-shader', code: String(code || '') })
    if (typeof module.getCompilationInfo === 'function') {
      var info = await module.getCompilationInfo()
      var errors = (info.messages || []).filter(function (m) { return m.type === 'error' })
      if (errors.length) {
        var detail = errors.map(function (m) {
          return (label || 'shader') + ' (' + m.lineNum + ':' + m.linePos + ') ' + m.message
        }).join('\n')
        throw new Error(detail)
      }
    }
    return module
  }

  var api = {
    DEFAULT_IDLE_TIMEOUT_MS: DEFAULT_IDLE_TIMEOUT_MS,
    isSupported: isSupported,
    getUnsupportedReason: getUnsupportedReason,
    isSoftwareAdapter: isSoftwareAdapter,
    acquire: acquire,
    resetAvailability: resetAvailability,
    getPoolState: getPoolState,
    createSurface: createSurface,
    createShaderModule: createShaderModule,
  }

  global.MineradioWebGPU = api
  if (typeof module !== 'undefined' && module.exports) module.exports = api
})(typeof window !== 'undefined' ? window : globalThis)
