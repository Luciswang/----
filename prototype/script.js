// ===== 页面导航 =====
function navigateTo(pageId) {
    // 隐藏所有页面
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // 显示目标页面
    const targetPage = document.getElementById('page-' + pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        
        // 页面切换动画
        targetPage.style.animation = 'fadeIn 0.3s ease';
    }
}

// ===== 语音记录 =====
let isRecording = false;
let recordingTime = 0;
let recordingTimer = null;

function toggleVoice() {
    const voiceBtn = document.getElementById('voiceBtn');
    const voiceTimer = document.getElementById('voiceTimer');
    
    if (!isRecording) {
        // 开始录音
        isRecording = true;
        voiceBtn.classList.add('recording');
        recordingTime = 0;
        
        // 更新计时器
        recordingTimer = setInterval(() => {
            recordingTime++;
            if (recordingTime >= 120) {
                // 超过2分钟自动停止
                stopRecording();
            } else {
                updateTimer();
            }
        }, 1000);
        
        showToast('开始录音');
    } else {
        // 停止录音
        stopRecording();
    }
}

function stopRecording() {
    const voiceBtn = document.getElementById('voiceBtn');
    
    isRecording = false;
    voiceBtn.classList.remove('recording');
    
    if (recordingTimer) {
        clearInterval(recordingTimer);
        recordingTimer = null;
    }
    
    showToast('录音完成，正在识别...');
    
    // 模拟语音识别
    setTimeout(() => {
        showToast('识别完成');
    }, 1500);
}

function updateTimer() {
    const voiceTimer = document.getElementById('voiceTimer');
    const minutes = Math.floor(recordingTime / 60);
    const seconds = recordingTime % 60;
    voiceTimer.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')} / 02:00`;
}

// ===== Toast 提示 =====
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2000);
}

// ===== 验证码倒计时 =====
function startCountdown(btn, seconds = 60) {
    let remaining = seconds;
    
    btn.disabled = true;
    btn.textContent = `${remaining}秒后重发`;
    
    const timer = setInterval(() => {
        remaining--;
        
        if (remaining <= 0) {
            clearInterval(timer);
            btn.disabled = false;
            btn.textContent = '获取验证码';
        } else {
            btn.textContent = `${remaining}秒后重发`;
        }
    }, 1000);
}

// ===== 表单验证 =====
function validatePhone(phone) {
    const phoneRegex = /^1[3-9]\d{9}$/;
    return phoneRegex.test(phone);
}

function validateCode(code) {
    return code && code.length === 6;
}

// ===== 登录表单 =====
document.addEventListener('DOMContentLoaded', function() {
    // 获取验证码按钮
    const verifyBtn = document.querySelector('.verify-btn');
    if (verifyBtn) {
        verifyBtn.addEventListener('click', function() {
            const phoneInput = document.querySelector('.form-input[type="tel"]');
            const phone = phoneInput.value;
            
            if (!validatePhone(phone)) {
                showToast('请输入正确的手机号');
                return;
            }
            
            startCountdown(this);
            showToast('验证码已发送');
        });
    }
    
    // 登录按钮
    const loginBtn = document.querySelector('.login-button');
    if (loginBtn) {
        loginBtn.addEventListener('click', function() {
            const inputs = document.querySelectorAll('.form-input');
            const phone = inputs[0].value;
            const code = inputs[1].value;
            
            if (!validatePhone(phone)) {
                showToast('请输入正确的手机号');
                return;
            }
            
            if (!validateCode(code)) {
                showToast('请输入6位验证码');
                return;
            }
            
            // 模拟登录
            this.textContent = '登录中...';
            this.disabled = true;
            
            setTimeout(() => {
                navigateTo('mobile-home');
                showToast('登录成功');
            }, 1000);
        });
    }
    
    // 任务卡片点击
    const taskCards = document.querySelectorAll('.task-card');
    taskCards.forEach(card => {
        card.addEventListener('click', function(e) {
            if (e.target.classList.contains('task-btn')) {
                // 点击了按钮，不处理
                return;
            }
            showToast('查看任务详情');
        });
    });
    
    // 任务按钮点击
    const taskBtns = document.querySelectorAll('.task-btn');
    taskBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            if (this.classList.contains('continue')) {
                showToast('继续执行任务');
            } else {
                showToast('开始执行任务');
            }
        });
    });
    
    // 底部导航点击
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            const label = this.querySelector('.nav-label').textContent;
            showToast(`切换到${label}`);
        });
    });
    
    // 标签删除
    const tagRemoves = document.querySelectorAll('.tag-remove');
    tagRemoves.forEach(remove => {
        remove.addEventListener('click', function(e) {
            e.stopPropagation();
            const tag = this.closest('.tag');
            tag.remove();
            showToast('标签已删除');
        });
    });
    
    // 照片删除
    const photoRemoves = document.querySelectorAll('.photo-remove');
    photoRemoves.forEach(remove => {
        remove.addEventListener('click', function(e) {
            e.stopPropagation();
            const photo = this.closest('.photo-item');
            photo.remove();
            showToast('照片已删除');
        });
    });
    
    // 添加照片
    const photoAdd = document.querySelector('.photo-add');
    if (photoAdd) {
        photoAdd.addEventListener('click', function() {
            showToast('打开相册/相机');
        });
    }
    
    // 底部操作按钮
    const actionBtns = document.querySelectorAll('.action-btn');
    actionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.classList.contains('save')) {
                showToast('已保存草稿');
            } else if (this.classList.contains('submit')) {
                // 提交已在HTML中处理
            }
        });
    });
});

// ===== 添加CSS动画 =====
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// ===== 导航菜单功能 =====
function showNavMenu(section) {
    const navMenu = document.getElementById('nav-menu');
    const navMenuTitle = document.getElementById('nav-menu-title');
    const navMenuContent = document.getElementById('nav-menu-content');
    
    if (navMenu && navMenuTitle && navMenuContent) {
        // 更新菜单标题
        const titles = {
            'home': '首页快捷操作',
            'tasks': '任务管理',
            'data': '数据统计',
            'profile': '个人设置'
        };
        navMenuTitle.textContent = titles[section] || '快捷操作';
        
        // 更新菜单内容
        const menuContent = generateMenuContent(section);
        navMenuContent.innerHTML = menuContent;
        
        // 显示菜单
        navMenu.classList.remove('hidden');
        navMenu.classList.add('show');
        
        // 记录用户行为
        smartAssistant.recordUserAction('menu_open', titles[section] || '快捷操作');
    }
}

function hideNavMenu() {
    const navMenu = document.getElementById('nav-menu');
    if (navMenu) {
        navMenu.classList.remove('show');
        setTimeout(() => {
            navMenu.classList.add('hidden');
        }, 300);
    }
}

function generateMenuContent(section) {
    const menuItems = {
        'home': [
            {icon: '🔍', text: '智能搜索', shortcut: '⌘F', action: 'quickSearch()'},
            {icon: '📊', text: '今日统计', shortcut: '⌘S', action: 'showTodayStats()'},
            {icon: '⚡', text: '一键签到', shortcut: '⌘C', action: 'quickCheckIn()'},
            {icon: '📋', text: '快速创建', shortcut: '⌘N', action: 'createTask()'},
            {icon: '🎙️', text: '语音记录', shortcut: '⌘V', action: 'navigateTo("mobile-voice")'},
            {icon: '📷', text: '现场拍照', shortcut: '⌘P', action: 'openCamera()'},
            {icon: '📍', text: '位置打卡', shortcut: '⌘L', action: 'locationCheckIn()'},
            {icon: '📢', text: '通知设置', shortcut: '⌘I', action: 'notificationSettings()'}
        ],
        'tasks': [
            {icon: '📝', text: '新建工单', shortcut: '⌘T', action: 'createTicket()'},
            {icon: '📅', text: '日程安排', shortcut: '⌘R', action: 'scheduleTask()'},
            {icon: '📈', text: '进度追踪', shortcut: '⌘P', action: 'trackProgress()'},
            {icon: '👥', text: '团队协作', shortcut: '⌘G', action: 'teamCollaboration()'},
            {icon: '📋', text: '模板管理', shortcut: '⌘M', action: 'templateManagement()'},
            {icon: '🔍', text: '任务筛选', shortcut: '⌘F', action: 'filterTasks()'},
            {icon: '📤', text: '批量导出', shortcut: '⌘E', action: 'exportTasks()'},
            {icon: '⚡', text: '智能分配', shortcut: '⌘A', action: 'autoAssign()'}
        ],
        'data': [
            {icon: '📊', text: '数据报表', shortcut: '⌘D', action: 'dataReport()'},
            {icon: '📈', text: '趋势分析', shortcut: '⌘A', action: 'trendAnalysis()'},
            {icon: '🔍', text: '智能洞察', shortcut: '⌘I', action: 'smartInsights()'},
            {icon: '📋', text: '导出数据', shortcut: '⌘E', action: 'exportData()'},
            {icon: '⚙️', text: '分析设置', shortcut: '⌘S', action: 'analysisSettings()'},
            {icon: '📱', text: '移动统计', shortcut: '⌘M', action: 'mobileStats()'},
            {icon: '🌍', text: '区域对比', shortcut: '⌘C', action: 'areaComparison()'},
            {icon: '🔮', text: '预测分析', shortcut: '⌘F', action: 'predictiveAnalysis()'}
        ],
        'profile': [
            {icon: '👤', text: '个人信息', shortcut: '⌘I', action: 'profileInfo()'},
            {icon: '⚙️', text: '系统设置', shortcut: '⌘S', action: 'systemSettings()'},
            {icon: '🔔', text: '通知偏好', shortcut: '⌘N', action: 'notificationPrefs()'},
            {icon: '🌙', text: '主题切换', shortcut: '⌘T', action: 'toggleTheme()'},
            {icon: '🔒', text: '隐私设置', shortcut: '⌘P', action: 'privacySettings()'},
            {icon: '📱', text: '界面布局', shortcut: '⌘L', action: 'layoutSettings()'},
            {icon: '🔍', text: '搜索历史', shortcut: '⌘H', action: 'searchHistory()'},
            {icon: '💾', text: '数据备份', shortcut: '⌘B', action: 'dataBackup()'}
        ]
    };
    
    const items = menuItems[section] || [];
    return items.map(item => `
        <div class="nav-menu-item" onclick="${item.action}; hideNavMenu();">
            <div class="nav-menu-icon">${item.icon}</div>
            <div class="nav-menu-text">${item.text}</div>
            <div class="nav-menu-shortcut">${item.shortcut}</div>
        </div>
    `).join('');
}

// ===== 快捷键功能 =====
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + 快捷键
    if (e.ctrlKey || e.metaKey) {
        switch(e.key) {
            case 'h':
                e.preventDefault();
                navigateTo('mobile-home');
                break;
            case 't':
                e.preventDefault();
                showNavMenu('tasks');
                break;
            case 'd':
                e.preventDefault();
                showNavMenu('data');
                break;
            case 'p':
                e.preventDefault();
                showNavMenu('profile');
                break;
            case 'f':
                e.preventDefault();
                quickSearch();
                break;
            case 's':
                e.preventDefault();
                showTodayStats();
                break;
            case 'v':
                e.preventDefault();
                navigateTo('mobile-voice');
                break;
            case 'c':
                e.preventDefault();
                quickCheckIn();
                break;
            case 'n':
                e.preventDefault();
                createTask();
                break;
            case 'e':
                e.preventDefault();
                exportData();
                break;
            case 'i':
                e.preventDefault();
                notificationSettings();
                break;
            case 'l':
                e.preventDefault();
                locationCheckIn();
                break;
            case 'b':
                e.preventDefault();
                dataBackup();
                break;
        }
    }
    
    // F1 帮助
    if (e.key === 'F1') {
        e.preventDefault();
        showContextHelp();
    }
    
    // ESC键关闭菜单
    if (e.key === 'Escape') {
        hideNavMenu();
    }
    
    // 数字键快速导航
    if (!e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey) {
        switch(e.key) {
            case '1':
                e.preventDefault();
                navigateTo('mobile-home');
                break;
            case '2':
                e.preventDefault();
                navigateTo('mobile-voice');
                break;
            case '3':
                e.preventDefault();
                showNavMenu('tasks');
                break;
            case '4':
                e.preventDefault();
                showNavMenu('data');
                break;
            case '5':
                e.preventDefault();
                showNavMenu('profile');
                break;
        }
    }
});

// ===== 快捷操作函数 =====
function quickSearch() {
    showToast('打开搜索面板');
    // 实现搜索功能
}

function showTodayStats() {
    showToast('显示今日统计');
    // 实现统计功能
}

function quickCheckIn() {
    showToast('签到成功');
    // 实现签到功能
}

function createTask() {
    showToast('创建新任务');
    // 实现任务创建
}

function notificationSettings() {
    showToast('打开通知设置');
    // 实现通知设置
}

// ===== 新增快捷操作函数 =====
function openCamera() {
    showToast('打开相机');
    // 实现相机功能
}

function locationCheckIn() {
    showToast('位置打卡成功');
    // 实现位置打卡
}

function filterTasks() {
    showToast('打开任务筛选');
    // 实现任务筛选
}

function exportTasks() {
    showToast('导出任务数据');
    // 实现任务导出
}

function autoAssign() {
    showToast('智能分配任务');
    // 实现智能分配
}

function mobileStats() {
    showToast('查看移动统计');
    // 实现移动统计
}

function areaComparison() {
    showToast('区域对比分析');
    // 实现区域对比
}

function predictiveAnalysis() {
    showToast('预测分析工具');
    // 实现预测分析
}

function layoutSettings() {
    showToast('界面布局设置');
    // 实现布局设置
}

function searchHistory() {
    showToast('查看搜索历史');
    // 实现搜索历史
}

function dataBackup() {
    showToast('数据备份中...');
    setTimeout(() => {
        showToast('数据备份完成');
    }, 2000);
    // 实现数据备份
}

// ===== 个性化设置功能 =====
function toggleDarkMode() {
    const isDark = document.body.classList.toggle('dark-mode');
    showToast(isDark ? '已切换到暗色模式' : '已切换到亮色模式');
    localStorage.setItem('darkMode', isDark);
}

function toggleCompactView() {
    const isCompact = document.body.classList.toggle('compact-mode');
    showToast(isCompact ? '已切换到紧凑模式' : '已切换到标准模式');
    localStorage.setItem('compactMode', isCompact);
}

// ===== 数据统计工具 =====
function showDataAnalysis() {
    showToast('打开数据分析工具');
    // 实现数据分析
}

function exportStatistics() {
    showToast('导出统计数据');
    // 实现数据导出
}

function showTrendChart() {
    showToast('显示趋势图表');
    // 实现图表显示
}

// ===== 上下文辅助功能 =====
function showContextHelp() {
    const currentPage = document.querySelector('.page.active');
    if (currentPage) {
        const pageId = currentPage.id;
        const helpTexts = {
            'page-mobile-home': '首页显示今日任务和快捷操作，可快速切换页面',
            'page-mobile-voice': '语音记录页面支持实时语音转文字和智能分类',
            'page-mobile-login': '登录页面支持手机验证码登录和第三方登录'
        };
        showToast(helpTexts[pageId] || '当前页面暂无帮助信息');
    }
}

// ===== 智能辅助功能 =====
class SmartAssistant {
    constructor() {
        this.userBehavior = [];
        this.lastOperation = null;
        this.userPreferences = {
            theme: 'light',
            notifications: true,
            autoCamera: false,
            quickActions: true,
            smartTips: true
        };
        this.workflowPatterns = {
            'mobile-home': ['签到', '查看任务', '语音记录', '拍照'],
            'mobile-voice': ['录音', '添加照片', '提交记录', '位置确认'],
            'mobile-login': ['获取验证码', '登录', '切换账号'],
            'page-mobile-home': ['签到', '查看任务', '语音记录', '拍照'],
            'page-mobile-voice': ['录音', '添加照片', '提交记录', '位置确认']
        };
        this.learningRate = 0.1; // 学习率，用于调整推荐权重
        this.init();
    }
    
    init() {
        // 加载用户行为历史
        this.loadUserBehavior();
        this.loadUserPreferences();
        
        // 监听用户操作
        this.setupEventListeners();
        
        // 启动智能推荐
        if (this.userPreferences.smartTips) {
            this.startSmartRecommendations();
        }
        
        // 启动情境感知
        this.startContextAwareness();
    }
    
    loadUserPreferences() {
        const saved = localStorage.getItem('userPreferences');
        if (saved) {
            this.userPreferences = { ...this.userPreferences, ...JSON.parse(saved) };
        }
    }
    
    saveUserPreferences() {
        localStorage.setItem('userPreferences', JSON.stringify(this.userPreferences));
    }
    
    loadUserBehavior() {
        const saved = localStorage.getItem('userBehavior');
        if (saved) {
            this.userBehavior = JSON.parse(saved);
        }
    }
    
    saveUserBehavior() {
        localStorage.setItem('userBehavior', JSON.stringify(this.userBehavior));
    }
    
    setupEventListeners() {
        // 监听页面切换
        document.addEventListener('click', (e) => {
            const target = e.target.closest('[onclick*="navigateTo"]');
            if (target) {
                this.recordUserAction('navigation', target.textContent.trim());
            }
        });
        
        // 监听按钮点击
        document.addEventListener('click', (e) => {
            const button = e.target.closest('button');
            if (button && !button.closest('.nav-menu')) {
                this.recordUserAction('button_click', button.textContent.trim());
            }
        });
        
        // 监听表单操作
        document.addEventListener('input', (e) => {
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
                this.recordUserAction('input', e.target.placeholder || '表单输入');
            }
        });
    }
    
    recordUserAction(type, content) {
        const action = {
            type,
            content,
            page: this.getCurrentPage(),
            timestamp: new Date().toISOString()
        };
        
        this.userBehavior.push(action);
        this.lastOperation = action;
        
        // 保持最近100条记录
        if (this.userBehavior.length > 100) {
            this.userBehavior = this.userBehavior.slice(-100);
        }
        
        this.saveUserBehavior();
    }
    
    getCurrentPage() {
        const activePage = document.querySelector('.page.active');
        return activePage ? activePage.id : 'unknown';
    }
    
    startSmartRecommendations() {
        // 每30秒检查一次是否需要推荐
        setInterval(() => {
            this.checkForRecommendations();
        }, 30000);
    }
    
    checkForRecommendations() {
        const currentPage = this.getCurrentPage();
        const recommendations = this.generateRecommendations(currentPage);
        
        if (recommendations.length > 0 && this.shouldShowRecommendation()) {
            this.showSmartTip(recommendations[0]);
        }
    }
    
    generateRecommendations(pageId) {
        const recommendations = [];
        const recentActions = this.getRecentActions(10);
        const timeOfDay = this.getTimeOfDay();
        
        // 基于页面和用户行为的智能推荐
        switch(pageId) {
            case 'page-mobile-home':
                // 早晨工作流程建议
                if (this.isMorning()) {
                    recommendations.push({
                        type: 'workflow',
                        message: '早上好！建议先完成今日签到，然后查看任务列表',
                        actions: ['签到', '查看任务'],
                        priority: 5
                    });
                }
                
                // 任务提醒
                if (this.hasPendingTasks()) {
                    const urgentTasks = this.getUrgentTasks();
                    recommendations.push({
                        type: 'reminder',
                        message: urgentTasks > 0 ? 
                            `您有${urgentTasks}项紧急任务需要处理` : 
                            '您有未完成的任务，建议优先处理',
                        actions: ['查看待办任务'],
                        priority: urgentTasks > 0 ? 10 : 7
                    });
                }
                
                // 基于历史行为的个性化推荐
                if (this.userFrequentlyUses('语音记录')) {
                    recommendations.push({
                        type: 'personalized',
                        message: '根据您的使用习惯，建议开始今天的语音记录工作',
                        actions: ['语音记录'],
                        priority: 6
                    });
                }
                
                // 时间敏感提醒
                if (this.isAfternoon() && this.hasUnfinishedTasks()) {
                    recommendations.push({
                        type: 'time_sensitive',
                        message: '下午工作时段，建议检查今日任务完成情况',
                        actions: ['查看任务进度'],
                        priority: 8
                    });
                }
                break;
                
            case 'page-mobile-voice':
                // 工作流程优化建议
                if (this.userRecentlyRecorded()) {
                    recommendations.push({
                        type: 'optimization',
                        message: '检测到您经常在工作记录后拍照，是否自动开启相机功能？',
                        actions: ['开启自动拍照'],
                        priority: 6
                    });
                }
                
                // 智能标签建议
                if (this.hasSimilarRecordings()) {
                    recommendations.push({
                        type: 'smart_tagging',
                        message: '根据相似记录，建议使用智能标签分类',
                        actions: ['智能分类'],
                        priority: 5
                    });
                }
                
                // 位置信息建议
                if (!this.hasLocationInfo()) {
                    recommendations.push({
                        type: 'location_reminder',
                        message: '建议添加当前位置信息，便于后续追踪',
                        actions: ['添加位置'],
                        priority: 7
                    });
                }
                break;
                
            case 'page-mobile-login':
                // 登录后快速操作建议
                recommendations.push({
                    type: 'quick_start',
                    message: '登录成功！快速开始今日工作',
                    actions: ['查看任务', '语音记录', '签到'],
                    priority: 8
                });
                break;
        }
        
        // 基于用户偏好的通用推荐
        if (this.userPreferences.notifications) {
            recommendations.push({
                type: 'general',
                message: '系统已为您优化通知设置，确保重要消息及时送达',
                actions: ['通知设置'],
                priority: 4
            });
        }
        
        // 按优先级排序并返回前3个推荐
        return recommendations
            .sort((a, b) => b.priority - a.priority)
            .slice(0, 3);
    }
    
    shouldShowRecommendation() {
        // 避免频繁打扰用户
        const lastShown = localStorage.getItem('lastRecommendationTime');
        if (lastShown) {
            const timeDiff = Date.now() - parseInt(lastShown);
            return timeDiff > 300000; // 5分钟
        }
        return true;
    }
    
    showSmartTip(recommendation) {
        const tipHtml = `
            <div class="smart-tip" id="smart-tip">
                <div class="tip-header">
                    <span class="tip-icon">💡</span>
                    <span class="tip-title">智能建议</span>
                    <button class="tip-close" onclick="hideSmartTip()">×</button>
                </div>
                <div class="tip-content">
                    <p>${recommendation.message}</p>
                    <div class="tip-actions">
                        ${recommendation.actions.map(action => 
                            `<button class="tip-action-btn" onclick="executeSmartAction('${action}')">${action}</button>`
                        ).join('')}
                    </div>
                </div>
            </div>
        `;
        
        // 移除现有提示
        const existingTip = document.getElementById('smart-tip');
        if (existingTip) {
            existingTip.remove();
        }
        
        // 添加新提示
        document.body.insertAdjacentHTML('beforeend', tipHtml);
        
        // 记录显示时间
        localStorage.setItem('lastRecommendationTime', Date.now().toString());
        
        // 5秒后自动隐藏
        setTimeout(() => {
            hideSmartTip();
        }, 5000);
    }
    
    // 情境感知功能
    startContextAwareness() {
        // 监听页面变化
        this.setupPageChangeDetection();
        
        // 监听用户活跃度
        this.setupActivityMonitoring();
        
        // 监听网络状态
        this.setupNetworkMonitoring();
    }
    
    setupPageChangeDetection() {
        // 监听页面切换
        document.addEventListener('click', (e) => {
            const target = e.target.closest('[onclick*="navigateTo"]');
            if (target) {
                this.handlePageChange(target.textContent.trim());
            }
        });
    }
    
    setupActivityMonitoring() {
        let idleTime = 0;
        const idleInterval = setInterval(() => {
            idleTime++;
            if (idleTime > 300) { // 5分钟无操作
                this.handleUserIdle();
            }
        }, 1000);
        
        // 重置空闲时间
        document.addEventListener('mousemove', () => idleTime = 0);
        document.addEventListener('keypress', () => idleTime = 0);
        document.addEventListener('click', () => idleTime = 0);
    }
    
    setupNetworkMonitoring() {
        window.addEventListener('online', () => {
            this.handleNetworkStatusChange(true);
        });
        
        window.addEventListener('offline', () => {
            this.handleNetworkStatusChange(false);
        });
    }
    
    handlePageChange(pageName) {
        // 记录页面切换模式
        const recentPages = this.getRecentPages();
        this.analyzeNavigationPattern(recentPages);
    }
    
    handleUserIdle() {
        // 用户长时间无操作，可以显示提醒或保存状态
        if (this.hasUnsavedWork()) {
            this.showSmartTip({
                type: 'reminder',
                message: '检测到您有未保存的工作，建议及时保存',
                actions: ['保存工作'],
                priority: 9
            });
        }
    }
    
    handleNetworkStatusChange(online) {
        if (!online) {
            this.showSmartTip({
                type: 'warning',
                message: '网络连接已断开，部分功能可能受限',
                actions: ['检查网络'],
                priority: 10
            });
        } else {
            this.showSmartTip({
                type: 'success',
                message: '网络连接已恢复',
                actions: [],
                priority: 5
            });
        }
    }
    
    // 辅助方法
    isMorning() {
        const hour = new Date().getHours();
        return hour >= 6 && hour < 12;
    }
    
    isAfternoon() {
        const hour = new Date().getHours();
        return hour >= 12 && hour < 18;
    }
    
    getTimeOfDay() {
        const hour = new Date().getHours();
        if (hour >= 6 && hour < 12) return 'morning';
        if (hour >= 12 && hour < 18) return 'afternoon';
        if (hour >= 18 && hour < 22) return 'evening';
        return 'night';
    }
    
    hasPendingTasks() {
        const pendingTasks = document.querySelectorAll('.task-item.pending');
        return pendingTasks.length > 0;
    }
    
    getUrgentTasks() {
        const urgentTasks = document.querySelectorAll('.task-item.pending .priority-high');
        return urgentTasks.length;
    }
    
    hasUnfinishedTasks() {
        const unfinishedTasks = document.querySelectorAll('.task-item:not(.completed)');
        return unfinishedTasks.length > 0;
    }
    
    userRecentlyRecorded() {
        const recentActions = this.getRecentActions(10);
        return recentActions.some(action => 
            action.content.includes('录音') || action.content.includes('语音')
        );
    }
    
    userFrequentlyUses(feature) {
        const actions = this.userBehavior.filter(action => 
            action.content.includes(feature)
        );
        return actions.length > 5; // 使用超过5次
    }
    
    hasSimilarRecordings() {
        // 基于内容的相似性检测（简化版）
        const recordings = this.userBehavior.filter(action => 
            action.type === 'voice_record'
        );
        return recordings.length > 3;
    }
    
    hasLocationInfo() {
        const locationSection = document.querySelector('.location-section');
        return locationSection && locationSection.textContent.includes('已获取');
    }
    
    hasUnsavedWork() {
        // 检查是否有未保存的表单或草稿
        const textareas = document.querySelectorAll('textarea');
        return Array.from(textareas).some(textarea => 
            textarea.value && !textarea.classList.contains('saved')
        );
    }
    
    getRecentPages() {
        const pageActions = this.userBehavior.filter(action => 
            action.type === 'navigation'
        );
        return pageActions.slice(-5).map(action => action.content);
    }
    
    analyzeNavigationPattern(pages) {
        // 分析用户导航模式，用于优化推荐
        const pattern = pages.join(' -> ');
        console.log('用户导航模式:', pattern);
    }
    
    getRecentActions(count) {
        return this.userBehavior.slice(-count);
    }
}

// 全局智能助手实例
const smartAssistant = new SmartAssistant();

// 智能提示相关函数
function hideSmartTip() {
    const tip = document.getElementById('smart-tip');
    if (tip) {
        tip.remove();
    }
}

function executeSmartAction(action) {
    hideSmartTip();
    
    switch(action) {
        case '签到':
            quickCheckIn();
            break;
        case '查看任务':
            navigateTo('mobile-home');
            break;
        case '查看待办任务':
            // 滚动到任务列表
            const taskSection = document.querySelector('.tasks-section');
            if (taskSection) {
                taskSection.scrollIntoView({ behavior: 'smooth' });
            }
            break;
        case '开启自动拍照':
            localStorage.setItem('autoCamera', 'true');
            showToast('已开启自动拍照功能');
            break;
    }
}

// ===== 情境感知搜索 =====
function setupSmartSearch() {
    const searchInputs = document.querySelectorAll('input[type="text"], input[type="search"]');
    
    searchInputs.forEach(input => {
        input.addEventListener('focus', function() {
            showSearchSuggestions(this);
        });
        
        input.addEventListener('input', function() {
            updateSearchSuggestions(this);
        });
    });
}

function showSearchSuggestions(input) {
    const suggestions = generateSearchSuggestions(input);
    
    const suggestionHtml = `
        <div class="search-suggestions" id="search-suggestions">
            <div class="suggestion-header">
                <span>搜索建议</span>
            </div>
            ${suggestions.map(suggestion => 
                `<div class="suggestion-item" onclick="selectSuggestion('${suggestion}')">${suggestion}</div>`
            ).join('')}
        </div>
    `;
    
    // 移除现有建议
    const existingSuggestions = document.getElementById('search-suggestions');
    if (existingSuggestions) {
        existingSuggestions.remove();
    }
    
    // 添加新建议
    input.parentNode.insertAdjacentHTML('afterend', suggestionHtml);
}

function updateSearchSuggestions(input) {
    const suggestions = generateSearchSuggestions(input);
    const suggestionsContainer = document.getElementById('search-suggestions');
    
    if (suggestionsContainer && input.value.length > 0) {
        suggestionsContainer.innerHTML = `
            <div class="suggestion-header">
                <span>搜索建议</span>
            </div>
            ${suggestions.map(suggestion => 
                `<div class="suggestion-item" onclick="selectSuggestion('${suggestion}')">${suggestion}</div>`
            ).join('')}
        `;
    } else if (suggestionsContainer && input.value.length === 0) {
        suggestionsContainer.remove();
    }
}

function generateSearchSuggestions(input) {
    const currentPage = smartAssistant.getCurrentPage();
    const baseSuggestions = ['今日任务', '工单', '巡查记录', '用户信息'];
    
    let pageSpecificSuggestions = [];
    switch(currentPage) {
        case 'page-mobile-home':
            pageSpecificSuggestions = ['待办任务', '已完成', '紧急任务', '我的日程'];
            break;
        case 'page-mobile-voice':
            pageSpecificSuggestions = ['语音记录', '照片', '位置信息', '时间范围'];
            break;
    }
    
    // 基于用户输入过滤建议
    const inputValue = input.value.toLowerCase();
    const allSuggestions = [...baseSuggestions, ...pageSpecificSuggestions];
    
    return allSuggestions.filter(suggestion => 
        suggestion.toLowerCase().includes(inputValue)
    ).slice(0, 5);
}

function selectSuggestion(suggestion) {
    const activeInput = document.querySelector('input:focus');
    if (activeInput) {
        activeInput.value = suggestion;
        activeInput.focus();
    }
    
    hideSearchSuggestions();
}

function hideSearchSuggestions() {
    const suggestions = document.getElementById('search-suggestions');
    if (suggestions) {
        suggestions.remove();
    }
}

// ===== 初始化设置 =====
document.addEventListener('DOMContentLoaded', function() {
    // 加载用户偏好设置
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
    }
    if (localStorage.getItem('compactMode') === 'true') {
        document.body.classList.add('compact-mode');
    }
    
    // 添加上下文帮助快捷键
    document.addEventListener('keydown', function(e) {
        if (e.key === 'F1') {
            e.preventDefault();
            showContextHelp();
        }
    });
    
    // 初始化智能搜索
    setupSmartSearch();
    
    // 点击其他地方隐藏搜索建议
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.search-suggestions') && !e.target.matches('input[type="text"], input[type="search"]')) {
            hideSearchSuggestions();
        }
    });
});

// ===== 任务管理功能 =====
function toggleTaskFilter() {
    const filterPanel = document.getElementById('taskFilterPanel');
    if (filterPanel) {
        filterPanel.classList.toggle('active');
    }
}

function filterTasks(filterType) {
    const tasks = document.querySelectorAll('.task-item');
    const filterOptions = document.querySelectorAll('.filter-option');
    
    // 更新筛选按钮状态
    filterOptions.forEach(option => {
        option.classList.remove('active');
        if (option.dataset.filter === filterType) {
            option.classList.add('active');
        }
    });
    
    // 筛选任务
    tasks.forEach(task => {
        if (filterType === 'all' || task.classList.contains(filterType)) {
            task.style.display = 'flex';
        } else {
            task.style.display = 'none';
        }
    });
    
    // 记录用户行为
    smartAssistant.recordUserAction('task_filter', filterType);
    
    showToast(`已筛选${filterType === 'all' ? '全部' : filterType}任务`);
}

function resetTaskFilter() {
    filterTasks('all');
    const filterPanel = document.getElementById('taskFilterPanel');
    if (filterPanel) {
        filterPanel.classList.remove('active');
    }
}

function startTask(button) {
    const taskItem = button.closest('.task-item');
    const taskTitle = taskItem.querySelector('.task-title').textContent;
    
    // 更新任务状态
    taskItem.classList.remove('pending');
    taskItem.classList.add('processing');
    
    // 更新按钮状态
    button.textContent = '进行中';
    button.classList.remove('primary');
    button.classList.add('continue');
    
    // 添加进度条
    const taskContent = taskItem.querySelector('.task-content');
    if (!taskContent.querySelector('.task-progress')) {
        const progressHtml = `
            <div class="task-progress">
                <div class="progress-bar">
                    <div class="progress-fill" style="width: 10%"></div>
                </div>
                <span class="progress-text">10% 开始执行</span>
            </div>
        `;
        taskContent.insertAdjacentHTML('beforeend', progressHtml);
    }
    
    showToast(`开始执行任务：${taskTitle}`);
    smartAssistant.recordUserAction('task_start', taskTitle);
}

function continueTask(button) {
    const taskItem = button.closest('.task-item');
    const taskTitle = taskItem.querySelector('.task-title').textContent;
    const progressBar = taskItem.querySelector('.progress-fill');
    const progressText = taskItem.querySelector('.progress-text');
    
    if (progressBar && progressText) {
        const currentWidth = parseInt(progressBar.style.width);
        const newWidth = Math.min(currentWidth + 20, 100);
        
        progressBar.style.width = `${newWidth}%`;
        progressText.textContent = `${newWidth}% ${newWidth === 100 ? '已完成' : '进行中'}`;
        
        if (newWidth === 100) {
            // 任务完成
            taskItem.classList.remove('processing');
            taskItem.classList.add('completed');
            button.textContent = '已完成';
            button.classList.remove('continue');
            
            // 更新任务统计
            updateTaskStats();
        }
    }
    
    showToast(`继续执行任务：${taskTitle}`);
    smartAssistant.recordUserAction('task_continue', taskTitle);
}

function viewTaskDetails(button) {
    const taskItem = button.closest('.task-item');
    const taskTitle = taskItem.querySelector('.task-title').textContent;
    
    // 创建任务详情弹窗
    const modalHtml = `
        <div class="task-modal" id="task-modal">
            <div class="modal-overlay" onclick="closeTaskModal()"></div>
            <div class="modal-content">
                <div class="modal-header">
                    <h3>任务详情</h3>
                    <button class="modal-close" onclick="closeTaskModal()">×</button>
                </div>
                <div class="modal-body">
                    <h4>${taskTitle}</h4>
                    <div class="task-details">
                        <div class="detail-item">
                            <span class="detail-label">任务状态：</span>
                            <span class="detail-value">${taskItem.classList.contains('completed') ? '已完成' : taskItem.classList.contains('processing') ? '进行中' : '待处理'}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">优先级：</span>
                            <span class="detail-value">${taskItem.dataset.priority === 'high' ? '紧急' : taskItem.dataset.priority === 'medium' ? '中等' : '普通'}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">位置：</span>
                            <span class="detail-value">${taskItem.querySelector('.task-location span').textContent}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">预计完成时间：</span>
                            <span class="detail-value">${taskItem.querySelector('.task-time').textContent}</span>
                        </div>
                    </div>
                    <div class="task-actions-modal">
                        <button class="btn-primary" onclick="startTaskFromModal('${taskTitle}')">开始执行</button>
                        <button class="btn-secondary" onclick="shareTask('${taskTitle}')">分享任务</button>
                        <button class="btn-secondary" onclick="delegateTask('${taskTitle}')">委托他人</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // 移除现有弹窗
    const existingModal = document.getElementById('task-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // 添加新弹窗
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    
    smartAssistant.recordUserAction('task_view_details', taskTitle);
}

function closeTaskModal() {
    const modal = document.getElementById('task-modal');
    if (modal) {
        modal.remove();
    }
}

function startTaskFromModal(taskTitle) {
    closeTaskModal();
    showToast(`开始执行任务：${taskTitle}`);
    // 这里可以添加具体的任务执行逻辑
}

function shareTask(taskTitle) {
    closeTaskModal();
    showToast(`任务"${taskTitle}"已分享`);
}

function delegateTask(taskTitle) {
    closeTaskModal();
    showToast(`任务"${taskTitle}"委托请求已发送`);
}

function updateTaskStats() {
    const tasks = document.querySelectorAll('.task-item');
    const totalTasks = tasks.length;
    const completedTasks = document.querySelectorAll('.task-item.completed').length;
    const processingTasks = document.querySelectorAll('.task-item.processing').length;
    const pendingTasks = document.querySelectorAll('.task-item.pending').length;
    
    // 更新统计显示
    const stats = document.querySelectorAll('.stat-value');
    if (stats.length >= 4) {
        stats[0].textContent = totalTasks;
        stats[1].textContent = completedTasks;
        stats[2].textContent = processingTasks;
        stats[3].textContent = pendingTasks;
    }
}

function showAllTasks() {
    showToast('显示全部任务');
    // 这里可以跳转到专门的任务管理页面
}

// ===== 语音记录增强功能 =====
function autoTagging() {
    const textarea = document.querySelector('.result-textarea');
    const text = textarea.value;
    
    if (!text.trim()) {
        showToast('请先录入语音内容');
        return;
    }
    
    showToast('正在智能分析内容...');
    
    // 模拟智能标签分析
    setTimeout(() => {
        const tags = analyzeTextForTags(text);
        if (tags.length > 0) {
            showSmartTagSuggestions(tags);
            showToast(`发现${tags.length}个相关标签`);
        } else {
            showToast('未发现相关标签');
        }
    }, 1500);
    
    smartAssistant.recordUserAction('voice_auto_tagging', text.substring(0, 50));
}

function analyzeTextForTags(text) {
    const tagKeywords = {
        '安全隐患': ['隐患', '危险', '安全', '消防', '火险'],
        '消防设施': ['消防栓', '灭火器', '消防通道', '消防设施'],
        '环境卫生': ['垃圾', '卫生', '清洁', '环境', '污染'],
        '设施维修': ['维修', '损坏', '故障', '设施', '设备'],
        '现场巡查': ['巡查', '检查', '现场', '巡视', '核查'],
        '整改通知': ['整改', '通知', '整改', '要求', '改进']
    };
    
    const suggestedTags = [];
    
    for (const [tag, keywords] of Object.entries(tagKeywords)) {
        if (keywords.some(keyword => text.includes(keyword))) {
            suggestedTags.push(tag);
        }
    }
    
    return suggestedTags;
}

function showSmartTagSuggestions(tags) {
    const suggestionsContainer = document.getElementById('smartTagSuggestions');
    if (suggestionsContainer) {
        const suggestionsList = suggestionsContainer.querySelector('.suggestions-list');
        suggestionsList.innerHTML = tags.map(tag => 
            `<span class="suggestion-tag" onclick="addSuggestedTag('${tag}')">${tag}</span>`
        ).join('');
        
        suggestionsContainer.classList.add('active');
    }
}

function hideSmartSuggestions() {
    const suggestionsContainer = document.getElementById('smartTagSuggestions');
    if (suggestionsContainer) {
        suggestionsContainer.classList.remove('active');
    }
}

function addSuggestedTag(tag) {
    const tagsList = document.getElementById('tagsList');
    if (tagsList) {
        // 检查是否已存在该标签
        const existingTags = tagsList.querySelectorAll('.tag-text');
        const tagExists = Array.from(existingTags).some(span => span.textContent === tag);
        
        if (!tagExists) {
            const tagHtml = `
                <div class="tag-item">
                    <span class="tag-text">${tag}</span>
                    <button class="tag-remove" onclick="removeTag(this)">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <line x1="18" y1="6" x2="6" y2="18"/>
                            <line x1="6" y1="6" x2="18" y2="18"/>
                        </svg>
                    </button>
                </div>
            `;
            tagsList.insertAdjacentHTML('beforeend', tagHtml);
        }
        
        hideSmartSuggestions();
        showToast(`已添加标签：${tag}`);
    }
}

function removeTag(button) {
    const tagItem = button.closest('.tag-item');
    const tagText = tagItem.querySelector('.tag-text').textContent;
    tagItem.remove();
    showToast(`已移除标签：${tagText}`);
}

function showTagSelector() {
    const predefinedTags = ['安全隐患', '环境卫生', '设施维修', '现场巡查', '整改通知', '居民投诉', '紧急处理', '日常维护'];
    
    const modalHtml = `
        <div class="tag-selector-modal" id="tag-selector-modal">
            <div class="modal-overlay" onclick="closeTagSelector()"></div>
            <div class="modal-content">
                <div class="modal-header">
                    <h3>选择标签</h3>
                    <button class="modal-close" onclick="closeTagSelector()">×</button>
                </div>
                <div class="modal-body">
                    <div class="tag-options">
                        ${predefinedTags.map(tag => 
                            `<span class="tag-option" onclick="selectTag('${tag}')">${tag}</span>`
                        ).join('')}
                    </div>
                    <div class="custom-tag-input">
                        <input type="text" id="customTagInput" placeholder="自定义标签...">
                        <button onclick="addCustomTag()">添加</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // 移除现有弹窗
    const existingModal = document.getElementById('tag-selector-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // 添加新弹窗
    document.body.insertAdjacentHTML('beforeend', modalHtml);
}

function closeTagSelector() {
    const modal = document.getElementById('tag-selector-modal');
    if (modal) {
        modal.remove();
    }
}

function selectTag(tag) {
    addSuggestedTag(tag);
    closeTagSelector();
}

function addCustomTag() {
    const input = document.getElementById('customTagInput');
    const tag = input.value.trim();
    
    if (tag) {
        addSuggestedTag(tag);
        closeTagSelector();
    }
}

function rateQuality(rating) {
    const feedbackText = rating === 'good' ? '识别准确' : '需要改进';
    showToast(`感谢您的反馈：${feedbackText}`);
    
    // 记录反馈数据
    const feedbackData = {
        rating: rating,
        timestamp: new Date().toISOString(),
        text: document.querySelector('.result-textarea').value
    };
    
    // 保存到本地存储
    let feedbackHistory = JSON.parse(localStorage.getItem('voiceFeedback') || '[]');
    feedbackHistory.push(feedbackData);
    localStorage.setItem('voiceFeedback', JSON.stringify(feedbackHistory));
    
    smartAssistant.recordUserAction('voice_quality_feedback', rating);
}

// ===== 导出函数供外部调用 =====
window.navigateTo = navigateTo;
window.showToast = showToast;
window.toggleVoice = toggleVoice;
window.showNavMenu = showNavMenu;
window.hideNavMenu = hideNavMenu;
window.toggleDarkMode = toggleDarkMode;
window.toggleCompactView = toggleCompactView;
window.showContextHelp = showContextHelp;
window.toggleTaskFilter = toggleTaskFilter;
window.filterTasks = filterTasks;
window.resetTaskFilter = resetTaskFilter;
window.startTask = startTask;
window.continueTask = continueTask;
window.viewTaskDetails = viewTaskDetails;
window.closeTaskModal = closeTaskModal;
window.startTaskFromModal = startTaskFromModal;
window.shareTask = shareTask;
window.delegateTask = delegateTask;
window.showAllTasks = showAllTasks;
window.autoTagging = autoTagging;
window.hideSmartSuggestions = hideSmartSuggestions;
window.addSuggestedTag = addSuggestedTag;
window.removeTag = removeTag;
window.showTagSelector = showTagSelector;
window.closeTagSelector = closeTagSelector;
window.selectTag = selectTag;
window.addCustomTag = addCustomTag;
window.rateQuality = rateQuality;
