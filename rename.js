/**
 * Sub-Store 节点重命名处理脚本
 * 作用：检测并处理重名的节点，自动为重复节点添加序号 (如: 节点名 02, 节点名 03)
 */
function operator(proxies) {
    // 创建一个字典来记录每个节点名字出现的次数
    const nameCounts = {};

    proxies.forEach(proxy => {
        const originalName = proxy.name;
        
        // 如果这个名字已经出现过了
        if (nameCounts[originalName]) {
            nameCounts[originalName]++; // 次数 +1
            // 给重复的节点名字加上后缀，例如 " 02", " 03"
            proxy.name = `${originalName} ${nameCounts[originalName].toString().padStart(2, '0')}`;
        } else {
            // 第一次出现，记录为 1
            nameCounts[originalName] = 1;
        }
    });

    return proxies;
}
