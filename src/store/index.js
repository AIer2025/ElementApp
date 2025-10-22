class ApiCache {
    // 静态属性存储缓存数据
    static cache = new Map();
    
    // 默认缓存过期时间（毫秒）
    static defaultTTL = 15 * 60 * 1000; // 15分钟
    
    /**
     * 设置缓存
     * @param {string} key - 缓存键
     * @param {any} value - 缓存值
     * @param {number} ttl - 缓存时间（毫秒），默认5分钟
     */
    static set(key, value, ttl = this.defaultTTL) {
        const expiresAt = Date.now() + ttl;
        this.cache.set(key, { value, expiresAt });
        this.log(`已缓存数据: ${key}, 过期时间: ${new Date(expiresAt).toLocaleTimeString()}`);
    }
    
    /**
     * 获取缓存
     * @param {string} key - 缓存键
     * @returns {any|null} 缓存值或null（如果不存在或已过期）
     */
    static get(key) {
        const item = this.cache.get(key);
        
        if (!item) {
            this.log(`缓存未命中: ${key}`);
            return null;
        }
        
        // 检查是否过期
        if (Date.now() > item.expiresAt) {
            this.cache.delete(key);
            this.log(`缓存已过期: ${key}`);
            return null;
        }
        
        this.log(`缓存命中: ${key}`);
        return item.value;
    }
    
    /**
     * 检查缓存是否存在且未过期
     * @param {string} key - 缓存键
     * @returns {boolean}
     */
    static has(key) {
        const item = this.cache.get(key);
        return item && Date.now() <= item.expiresAt;
    }
    
    /**
     * 删除缓存
     * @param {string} key - 缓存键
     */
    static delete(key) {
        this.cache.delete(key);
        this.log(`已删除缓存: ${key}`);
    }
    
    /**
     * 清空所有缓存
     */
    static clear() {
        this.cache.clear();
        this.log('已清空所有缓存');
    }
    
    /**
     * 获取缓存大小
     * @returns {number}
     */
    static size() {
        return this.cache.size;
    }
    
    /**
     * 获取所有缓存键
     * @returns {string[]}
     */
    static keys() {
        return Array.from(this.cache.keys());
    }
    
    /**
     * 清理过期缓存
     */
    static cleanup() {
        const now = Date.now();
        let count = 0;
        
        for (const [key, item] of this.cache.entries()) {
            if (now > item.expiresAt) {
                this.cache.delete(key);
                count++;
            }
        }
        
        if (count > 0) {
            this.log(`已清理 ${count} 个过期缓存项`);
        }
    }
    
    /**
     * 模拟API请求
     * @param {string} url - API地址
     * @param {number} ttl - 缓存时间
     * @returns {Promise}
     */
    static async fetchWithCache(url, ttl = this.defaultTTL) {
        // 先尝试从缓存获取
        const cached = this.get(url);
        if (cached) {
            return cached;
        }
        
        try {
            this.log(`正在请求API: ${url}`);
            // 模拟API请求延迟
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // 模拟API响应数据
            const data = {
                url,
                timestamp: new Date().toISOString(),
                data: `来自 ${url} 的模拟数据`
            };
            
            // 设置缓存
            this.set(url, data, ttl);
            return data;
        } catch (error) {
            this.log(`API请求失败: ${url} - ${error.message}`);
            throw error;
        }
    }
    
    /**
     * 日志记录
     * @param {string} message - 日志消息
     */
    static log(message) {
        const timestamp = new Date().toLocaleTimeString();
        console.log(`[ApiCache] ${timestamp}: ${message}`);
        
        // 如果存在日志回调，则调用
        if (this.logCallback) {
            this.logCallback(timestamp, message);
        }
    }
    
    /**
     * 设置日志回调
     * @param {Function} callback - 回调函数
     */
    static setLogCallback(callback) {
        this.logCallback = callback;
    }
}

export default ApiCache;