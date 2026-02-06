/**
 * Beautiful Mermaid Editor - 主逻辑文件
 */

// 全局变量
let mermaidEditor = null;
let currentTheme = 'default';
let mermaidInitialized = false;

// Mermaid 主题映射
const mermaidThemes = {
    default: 'zincLight',
    forest: 'nord',
    neutral: 'githubLight',
    dark: 'zincDark',
    base: 'solarizedLight',
    undefined: 'dracula'
};

// 示例脚本
const examples = {
    flowchart: `graph TD
    A[开始] --> B{判断条件}
    B -->|是| C[处理步骤1]
    B -->|否| D[处理步骤2]
    C --> E[结束]
    D --> E
    E --> F[输出结果]
    
    style A fill:#8b5cf6,stroke:#7c3aed,color:white
    style B fill:#f59e0b,stroke:#d97706,color:white
    style C fill:#10b981,stroke:#059669,color:white
    style D fill:#ef4444,stroke:#dc2626,color:white
    style E fill:#6366f1,stroke:#4f46e5,color:white
    style F fill:#ec4899,stroke:#db2777,color:white`,
    
    sequence: `sequenceDiagram
    participant User as 用户
    participant Client as 客户端
    participant Server as 服务器
    participant DB as 数据库
    
    User->>Client: 发送请求
    Client->>Server: 转发请求
    Server->>DB: 查询数据
    DB-->>Server: 返回结果
    Server-->>Client: 响应数据
    Client-->>User: 显示结果
    
    Note over User,DB: 完整的请求响应流程
    Note over Client,Server: 安全传输层`,
    
    class: `classDiagram
    Animal <|-- Duck
    Animal <|-- Fish
    Animal <|-- Zebra
    Animal : +int age
    Animal : +String gender
    Animal: +isMammal()
    
    class Duck{
        +String beakColor
        +swim()
        +quack()
    }
    
    class Fish{
        -int sizeInFeet
        -canEat()
    }
    
    class Zebra{
        +bool isWild
        +run()
    }`,
    
    state: `stateDiagram-v2
    [*] --> 初始状态
    初始状态 --> 处理中: 接收请求
    处理中 --> 验证: 数据校验
    验证 --> 处理中: 校验失败
    验证 --> 处理完成: 校验成功
    处理完成 --> [*]: 返回结果
    
    state 处理中 {
        [*] --> 步骤1
        步骤1 --> 步骤2
        步骤2 --> [*]
    }`,
    
    gantt: `gantt
    title 项目开发进度
    dateFormat YYYY-MM-DD
    section 需求分析
    需求调研       :a1, 2024-01-01, 14d
    需求文档       :a2, after a1, 7d
    section 设计
    原型设计       :b1, after a2, 10d
    UI设计         :b2, after b1, 14d
    section 开发
    前端开发       :c1, after b2, 21d
    后端开发       :c2, after b2, 28d
    section 测试
    集成测试       :d1, after c1, 10d
    上线发布       :2024-03-15, 5d`,
    
    pie: `pie title 编程语言使用统计
    "JavaScript" : 45
    "Python" : 30
    "TypeScript" : 15
    "Go" : 5
    "Rust" : 3
    "其他" : 2`,
    
    er: `erDiagram
    USER ||--o{ ORDER : places
    USER ||--o{ REVIEW : writes
    PRODUCT ||--o{ ORDER-LINE : contains
    ORDER ||--|{ ORDER-LINE : has
    REVIEW }|--|| PRODUCT : for
    
    USER {
        int id PK
        string name
        string email
        date created_at
    }
    
    ORDER {
        int id PK
        int user_id FK
        date order_date
        decimal total_amount
        string status
    }
    
    PRODUCT {
        int id PK
        string name
        decimal price
        int stock
    }`
};

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    initCodeMirror();
    initEventListeners();
    loadDefaultExample();
});

// 初始化 CodeMirror 编辑器
function initCodeMirror() {
    mermaidEditor = CodeMirror.fromTextArea(document.getElementById('mermaid-editor'), {
        mode: 'javascript',
        theme: 'dracula',
        lineNumbers: true,
        indentUnit: 4,
        smartIndent: true,
        matchBrackets: true,
        autoCloseBrackets: true,
        lineWrapping: true,
        foldGutter: true,
        gutters: ['CodeMirror-linenumbers', 'CodeMirror-foldgutter']
    });
    
    // 监听内容变化，自动更新预览
    mermaidEditor.on('change', debounce(updatePreview, 500));
}

// initMermaid removed

// 初始化事件监听
function initEventListeners() {
    // 监听窗口大小变化
    window.addEventListener('resize', debounce(updatePreview, 300));
}

// 加载默认示例
function loadDefaultExample() {
    loadExample('flowchart');
}

// 加载示例
function loadExample(type) {
    if (examples[type]) {
        mermaidEditor.setValue(examples[type]);
        setTimeout(updatePreview, 100);
    }
}

// 设置主题
function setTheme(theme) {
    currentTheme = theme;
    
    // 更新按钮状态
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.theme === theme) {
            btn.classList.add('active');
        }
    });
    
    // 更新预览
    updatePreview();
}

// 更新预览
async function updatePreview() {
    const code = mermaidEditor.getValue().trim();
    const preview = document.getElementById('mermaid-preview');
    const errorContainer = document.getElementById('error-container');
    const errorMessage = document.getElementById('error-message');
    
    // 隐藏错误提示
    errorContainer.classList.add('hidden');
    
    if (!code) {
        preview.innerHTML = '<p class="text-gray-400">在此输入 Mermaid 脚本查看预览效果...</p>';
        return;
    }
    
    try {
        // 获取参数
        const width = document.getElementById('param-width').value;
        const height = document.getElementById('param-height').value;
        const scale = document.getElementById('param-scale').value;
        
        // 获取主题
        const themeName = mermaidThemes[currentTheme] || 'zincLight';
        const baseTheme = beautifulMermaid.THEMES[themeName];
        
        // 获取自定义颜色
        const bg = document.getElementById('text-bg').value.trim();
        const fg = document.getElementById('text-fg').value.trim();
        const accent = document.getElementById('text-accent').value.trim();
        const line = document.getElementById('text-line').value.trim();
        const surface = document.getElementById('text-surface').value.trim();
        const border = document.getElementById('text-border').value.trim();

        // 构建选项
        const options = { ...baseTheme };
        if (bg) options.bg = bg;
        if (fg) options.fg = fg;
        if (accent) options.accent = accent;
        if (line) options.line = line;
        if (surface) options.surface = surface;
        if (border) options.border = border;
        
        // 渲染图表
        const svg = await beautifulMermaid.renderMermaid(code, options);
        
        // 应用样式
        let styledSvg = svg;
        if (scale && scale !== '1') {
            styledSvg = svg.replace('<svg', `<svg transform="scale(${scale})" transform-origin="center"`);
        }
        if (width && height) {
            styledSvg = styledSvg.replace(/<svg([^>]*)>/, `<svg$1 style="max-width: ${width}px; max-height: ${height}px;">`);
        }
        
        preview.innerHTML = styledSvg;
        
        // 添加交互效果
        setupDiagramInteractions(preview);
        
    } catch (error) {
        showError(error.message);
    }
}

// 显示错误信息
function showError(message) {
    const errorContainer = document.getElementById('error-container');
    const errorMessage = document.getElementById('error-message');
    
    errorContainer.classList.remove('hidden');
    errorMessage.textContent = message;
}

// 格式化代码
function formatCode() {
    const code = mermaidEditor.getValue();
    const lines = code.split('\n');
    
    // 简单的格式化逻辑
    let formatted = '';
    let indentLevel = 0;
    const indentSize = 4;
    
    lines.forEach(line => {
        const trimmed = line.trim();
        if (!trimmed) {
            formatted += '\n';
            return;
        }
        
        // 减少缩进的情况
        if (trimmed.startsWith('}') || trimmed.startsWith(']') || trimmed.startsWith(')') || 
            trimmed.endsWith('}') || trimmed.endsWith(']') || trimmed.endsWith(')')) {
            indentLevel = Math.max(0, indentLevel - 1);
        }
        
        formatted += ' '.repeat(indentLevel * indentSize) + trimmed + '\n';
        
        // 增加缩进的情况
        if (trimmed.includes('{') || trimmed.includes('[') || trimmed.includes('(') ||
            trimmed.endsWith('{') || trimmed.endsWith('[') || trimmed.endsWith('(')) {
            indentLevel++;
        }
    });
    
    mermaidEditor.setValue(formatted.trim());
    showNotification('✨ 代码已格式化');
}

// 清空编辑器
function clearEditor() {
    if (confirm('确定要清空编辑器吗？')) {
        mermaidEditor.setValue('');
        document.getElementById('mermaid-preview').innerHTML = '<p class="text-gray-400">在此输入 Mermaid 脚本查看预览效果...</p>';
    }
}

// 导出 SVG
function exportSVG() {
    const preview = document.getElementById('mermaid-preview');
    const svgElement = preview.querySelector('svg');
    
    if (!svgElement) {
        showError('没有可导出的图表');
        return;
    }
    
    try {
        // 获取 SVG 内容
        const svgContent = svgElement.outerHTML;
        
        // 创建 Blob 并下载
        const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `mermaid-diagram-${Date.now()}.svg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        showNotification('📤 SVG 导出成功！');
    } catch (error) {
        showError('导出失败: ' + error.message);
    }
}

// 导出 PNG
function exportPNG() {
    const preview = document.getElementById('mermaid-preview');
    const svgElement = preview.querySelector('svg');
    
    if (!svgElement) {
        showError('没有可导出的图表');
        return;
    }
    
    try {
        // 获取参数
        const width = parseInt(document.getElementById('param-width').value) || 800;
        const height = parseInt(document.getElementById('param-height').value) || 600;
        const scale = parseFloat(document.getElementById('param-scale').value) || 1;
        
        // 获取 SVG 数据
        const svgData = new XMLSerializer().serializeToString(svgElement);
        const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(svgBlob);
        
        // 创建图片对象
        const img = new Image();
        img.onload = function() {
            // 创建画布
            const canvas = document.createElement('canvas');
            canvas.width = width * scale;
            canvas.height = height * scale;
            
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = 'white';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            
            // 导出 PNG
            canvas.toBlob(function(blob) {
                const pngUrl = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = pngUrl;
                link.download = `mermaid-diagram-${Date.now()}.png`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                URL.revokeObjectURL(pngUrl);
                URL.revokeObjectURL(url);
                
                showNotification('🖼️ PNG 导出成功！');
            }, 'image/png');
        };
        
        img.src = url;
    } catch (error) {
        showError('导出失败: ' + error.message);
    }
}

// 设置图表交互
function setupDiagramInteractions(container) {
    // 为节点添加悬停效果
    container.querySelectorAll('.node, .nodeLabel, .edgeLabel').forEach(node => {
        node.style.cursor = 'pointer';
        node.style.transition = 'all 0.2s ease';
        
        node.addEventListener('mouseenter', function() {
            this.style.opacity = '0.8';
            this.style.transform = 'scale(1.02)';
        });
        
        node.addEventListener('mouseleave', function() {
            this.style.opacity = '1';
            this.style.transform = 'scale(1)';
        });
    });
}

// 显示通知
function showNotification(message) {
    // 移除已存在的通知
    const existing = document.querySelector('.export-success');
    if (existing) {
        existing.remove();
    }
    
    // 创建新通知
    const notification = document.createElement('div');
    notification.className = 'export-success';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // 3秒后移除
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// 防抖函数
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 同步颜色输入
function syncColorInput(type, value) {
    const colorInput = document.getElementById(`color-${type}`);
    const textInput = document.getElementById(`text-${type}`);
    
    // 如果是来自 color picker 的输入，直接同步到 text
    // 如果是来自 text 的输入，尝试同步到 color picker（只有 hex 格式有效）
    
    if (!value) {
        textInput.value = '';
        // colorInput.value = '#000000'; // 无法重置为"无"，保持原样
        return;
    }

    textInput.value = value;
    
    // 简单的 hex 检查
    if (/^#[0-9A-F]{6}$/i.test(value)) {
        colorInput.value = value;
    }
}

