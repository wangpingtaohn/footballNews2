// 主JavaScript文件

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 根据当前页面执行不同的初始化
    const path = window.location.pathname;
    const filename = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
    
    // 初始化用户区域（所有页面都需要）
    initUserArea();
    
    // 初始化登录弹窗
    initLoginModal();
    
    // 根据页面类型执行特定初始化
    switch(filename) {
        case 'index.html':
            initCarousel();
            initNewsList();
            break;
        case 'login.html':
            initLoginPage();
            break;
        case 'register.html':
            initRegisterPage();
            break;
        case 'news-list.html':
            initNewsListFull();
            break;
        case 'news-detail.html':
            initNewsDetail();
            break;
        case 'members.html':
            initMembersPage();
            break;
        case 'publish-news.html':
            initPublishPage();
            break;
        case 'company.html':
            // 公司信息页面主要是静态内容，无需特殊初始化
            break;
    }
});

// 初始化用户区域
function initUserArea() {
    const userArea = document.getElementById('userArea');
    
    if (!userArea) return;
    
    if (currentUser) {
        // 获取显示名称（优先使用displayName，如果没有则使用name）
        const displayName = currentUser.displayName || currentUser.name;
        
        // 构建下拉菜单内容 - 改进结构，让退出按钮更明显
        let dropdownHTML = `
            <div class="dropdown-header">
                <span class="dropdown-header-title">个人信息</span>
            </div>
            <div class="dropdown-info">
                <p><strong>姓名：</strong>${displayName}</p>
                <p><strong>性别：</strong>${currentUser.gender}</p>
                <p><strong>年龄：</strong>${currentUser.age}岁</p>
                <p><strong>所在俱乐部：</strong>${currentUser.club}</p>
                <p><strong>场上位置：</strong>${currentUser.position}</p>
                <p><strong>球衣号码：</strong>${currentUser.jerseyNumber}</p>
            </div>
        `;
        
        // 如果是管理员，添加管理员按钮
        if (currentUser.isAdmin) {
            dropdownHTML += `
                <div class="admin-actions">
                    <button class="btn btn-primary admin-btn" id="publishBtn">📝 发布信息</button>
                    <button class="btn btn-secondary admin-btn" id="viewMembersBtn">👥 查看成员列表</button>
                </div>
            `;
        }
        
        // 添加退出登录按钮 - 使用更明显的样式
        dropdownHTML += `
            <div class="logout-section">
                <button class="btn logout-btn" id="logoutBtn">🚪 退出登录</button>
            </div>
        `;
        
        // 已登录状态 - 添加下拉箭头提示，同时包含完整的下拉菜单结构
        userArea.innerHTML = `
            <div class="user-info" id="userInfo" title="点击查看个人信息和操作">
                <div class="user-avatar">${displayName.charAt(0)}</div>
                <span class="user-name">${displayName}</span>
                <span class="user-dropdown-arrow">▼</span>
            </div>
            <!-- 用户下拉菜单 -->
            <div class="user-dropdown" id="userDropdown">
                <div class="dropdown-content" id="dropdownContent">
                    ${dropdownHTML}
                </div>
            </div>
        `;
        
        // 重新获取元素引用（因为innerHTML替换后原来的引用失效了）
        const userInfo = document.getElementById('userInfo');
        const userDropdown = document.getElementById('userDropdown');
        const dropdownContent = document.getElementById('dropdownContent');
        
        function toggleDropdown() {
            const isShowing = userDropdown.classList.contains('show');
            if (isShowing) {
                userDropdown.classList.remove('show');
                userInfo.classList.remove('active');
            } else {
                userDropdown.classList.add('show');
                userInfo.classList.add('active');
            }
        }
        
        userInfo.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleDropdown();
        });
        
        // 点击其他地方关闭下拉菜单
        function closeDropdown(event) {
            // 检查点击是否在下拉菜单或用户信息区域内
            const clickedInsideDropdown = userDropdown.contains(event.target);
            const clickedInsideUserInfo = userInfo.contains(event.target);
            
            if (!clickedInsideDropdown && !clickedInsideUserInfo) {
                userDropdown.classList.remove('show');
                userInfo.classList.remove('active');
            }
        }
        
        // 使用事件委托，确保只绑定一次
        if (!document._userDropdownListener) {
            document.addEventListener('click', closeDropdown);
            document._userDropdownListener = closeDropdown;
        }
        
        // 阻止下拉菜单内部点击关闭
        userDropdown.addEventListener('click', function(e) {
            e.stopPropagation();
        });
        
        // 使用事件委托来绑定按钮事件 - 更可靠
        dropdownContent.addEventListener('click', function(e) {
            const target = e.target;
            
            // 退出登录按钮
            if (target.id === 'logoutBtn' || target.closest('#logoutBtn')) {
                e.preventDefault();
                performLogout();
            }
            
            // 发布信息按钮
            if (target.id === 'publishBtn' || target.closest('#publishBtn')) {
                e.preventDefault();
                window.location.href = 'publish-news.html';
            }
            
            // 查看成员列表按钮
            if (target.id === 'viewMembersBtn' || target.closest('#viewMembersBtn')) {
                e.preventDefault();
                window.location.href = 'members.html';
            }
        });
        
    } else {
        // 未登录状态 - 显示头像图标，点击打开登录弹窗
        userArea.innerHTML = `
            <div class="login-icon-btn" id="loginIconBtn" title="点击登录">
                <span class="login-icon">👤</span>
            </div>
        `;
        
        // 绑定点击事件打开登录弹窗
        const loginIconBtn = document.getElementById('loginIconBtn');
        if (loginIconBtn) {
            loginIconBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                openLoginModal();
            });
        }
    }
}

// 打开登录弹窗
function openLoginModal() {
    const loginModal = document.getElementById('loginModal');
    if (loginModal) {
        loginModal.classList.add('show');
        // 清空之前的错误信息
        const loginError = document.getElementById('loginModalError');
        if (loginError) {
            loginError.style.display = 'none';
        }
        // 聚焦到用户名输入框
        const loginName = document.getElementById('loginModalName');
        if (loginName) {
            setTimeout(() => loginName.focus(), 100);
        }
    }
}

// 关闭登录弹窗
function closeLoginModal() {
    const loginModal = document.getElementById('loginModal');
    if (loginModal) {
        loginModal.classList.remove('show');
    }
}

// 初始化登录弹窗
function initLoginModal() {
    const loginModal = document.getElementById('loginModal');
    const loginModalClose = document.getElementById('loginModalClose');
    const loginModalForm = document.getElementById('loginModalForm');
    
    if (!loginModal) return;
    
    // 检查是否有注册成功后传递的登录信息
    const pendingLogin = localStorage.getItem('qiongjia_pendingLogin');
    if (pendingLogin) {
        try {
            const loginInfo = JSON.parse(pendingLogin);
            // 自动填充登录表单
            const loginName = document.getElementById('loginModalName');
            const loginPassword = document.getElementById('loginModalPassword');
            if (loginName && loginPassword) {
                loginName.value = loginInfo.name;
                loginPassword.value = loginInfo.password;
            }
            // 清除临时存储
            localStorage.removeItem('qiongjia_pendingLogin');
            // 自动打开登录弹窗
            setTimeout(() => openLoginModal(), 100);
        } catch (e) {
            console.error('解析登录信息失败:', e);
        }
    }
    
    // 关闭按钮事件
    if (loginModalClose) {
        loginModalClose.addEventListener('click', function() {
            closeLoginModal();
        });
    }
    
    // 按ESC键关闭 - 可选，用户可以选择是否启用
    // document.addEventListener('keydown', function(e) {
    //     if (e.key === 'Escape' && loginModal.classList.contains('show')) {
    //         closeLoginModal();
    //     }
    // });
    
    // 登录表单提交
    if (loginModalForm) {
        loginModalForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('loginModalName').value.trim();
            const password = document.getElementById('loginModalPassword').value;
            const loginError = document.getElementById('loginModalError');
            
            // 验证用户
            const user = users.find(u => u.name === name && u.password === password);
            
            if (user) {
                // 登录成功
                currentUser = user;
                saveToStorage();
                closeLoginModal();
                // 刷新用户区域显示
                initUserArea();
            } else {
                // 登录失败
                if (loginError) {
                    loginError.textContent = '用户名或密码错误';
                    loginError.style.display = 'block';
                }
            }
        });
    }
}

// 执行退出登录操作 - 独立函数，更清晰
function performLogout() {
    // 确认退出
    if (confirm('确定要退出登录吗？')) {
        // 清除当前用户
        currentUser = null;
        
        // 保存到localStorage
        saveToStorage();
        
        // 显示提示
        alert('已成功退出登录');
        
        // 刷新页面或跳转到首页
        window.location.href = 'index.html';
    }
}

// 初始化轮播图
function initCarousel() {
    const carouselTrack = document.getElementById('carouselTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const indicators = document.getElementById('carouselIndicators');
    
    if (!carouselTrack) return;
    
    // 筛选轮播资讯
    const carouselNews = newsList.filter(news => news.isCarousel);
    
    if (carouselNews.length === 0) return;
    
    let currentIndex = 0;
    
    // 生成轮播项
    let carouselHTML = '';
    carouselNews.forEach(news => {
        carouselHTML += `
            <div class="carousel-item">
                <img src="${news.coverImage}" alt="${news.title}">
                <div class="carousel-item-info">
                    <h3>${news.title}</h3>
                    <p>${news.publishTime}</p>
                </div>
            </div>
        `;
    });
    carouselTrack.innerHTML = carouselHTML;
    
    // 生成指示器
    let indicatorsHTML = '';
    for (let i = 0; i < carouselNews.length; i++) {
        indicatorsHTML += `<div class="indicator ${i === 0 ? 'active' : ''}" data-index="${i}"></div>`;
    }
    indicators.innerHTML = indicatorsHTML;
    
    // 绑定轮播项点击事件
    const carouselItems = document.querySelectorAll('.carousel-item');
    carouselItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            const newsId = carouselNews[index].id;
            window.location.href = `news-detail.html?id=${newsId}`;
        });
        item.style.cursor = 'pointer';
    });
    
    // 更新轮播位置
    function updateCarousel() {
        const track = document.getElementById('carouselTrack');
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        // 更新指示器
        const allIndicators = document.querySelectorAll('.indicator');
        allIndicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === currentIndex);
        });
    }
    
    // 下一张
    function nextSlide() {
        currentIndex = (currentIndex + 1) % carouselNews.length;
        updateCarousel();
    }
    
    // 上一张
    function prevSlide() {
        currentIndex = (currentIndex - 1 + carouselNews.length) % carouselNews.length;
        updateCarousel();
    }
    
    // 绑定按钮事件
    if (nextBtn) {
        nextBtn.addEventListener('click', nextSlide);
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', prevSlide);
    }
    
    // 绑定指示器点击事件
    const allIndicators = document.querySelectorAll('.indicator');
    allIndicators.forEach(indicator => {
        indicator.addEventListener('click', function() {
            currentIndex = parseInt(this.getAttribute('data-index'));
            updateCarousel();
        });
    });
    
    // 自动轮播
    let autoSlideInterval = setInterval(nextSlide, 5000);
    
    // 鼠标悬停时暂停自动轮播
    const carouselContainer = document.getElementById('carouselContainer');
    if (carouselContainer) {
        carouselContainer.addEventListener('mouseenter', function() {
            clearInterval(autoSlideInterval);
        });
        
        carouselContainer.addEventListener('mouseleave', function() {
            autoSlideInterval = setInterval(nextSlide, 5000);
        });
    }
}

// 初始化首页资讯列表
function initNewsList() {
    const newsListElement = document.getElementById('newsList');
    
    if (!newsListElement) return;
    
    // 显示前4条资讯
    const displayNews = newsList.slice(0, 4);
    
    renderNewsItems(newsListElement, displayNews);
}

// 初始化完整资讯列表
function initNewsListFull() {
    const newsListFullElement = document.getElementById('newsListFull');
    
    if (!newsListFullElement) return;
    
    renderNewsItems(newsListFullElement, newsList);
}

// 渲染资讯列表项
function renderNewsItems(container, newsItems) {
    if (newsItems.length === 0) {
        container.innerHTML = '<p class="no-data">暂无资讯</p>';
        return;
    }
    
    let HTML = '';
    newsItems.forEach(news => {
        // 截取内容摘要（前100个字符）
        const excerpt = news.content.length > 100 ? news.content.substring(0, 100) + '...' : news.content;
        
        HTML += `
            <div class="news-item" data-id="${news.id}">
                <img src="${news.coverImage}" alt="${news.title}" class="news-item-cover">
                <div class="news-item-content">
                    <h3 class="news-item-title">${news.title}</h3>
                    <p class="news-item-time">${news.publishTime}</p>
                    <p class="news-item-excerpt">${excerpt}</p>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = HTML;
    
    // 绑定点击事件
    const newsElements = container.querySelectorAll('.news-item');
    newsElements.forEach(element => {
        element.addEventListener('click', function() {
            const newsId = this.getAttribute('data-id');
            window.location.href = `news-detail.html?id=${newsId}`;
        });
    });
}

// 初始化资讯详情页
function initNewsDetail() {
    const newsDetailContainer = document.getElementById('newsDetailContainer');
    
    if (!newsDetailContainer) return;
    
    // 获取URL参数中的资讯ID
    const urlParams = new URLSearchParams(window.location.search);
    const newsId = parseInt(urlParams.get('id'));
    
    if (!newsId) {
        newsDetailContainer.innerHTML = '<p class="no-data">资讯不存在</p>';
        return;
    }
    
    // 查找对应的资讯
    const news = newsList.find(n => n.id === newsId);
    
    if (!news) {
        newsDetailContainer.innerHTML = '<p class="no-data">资讯不存在</p>';
        return;
    }
    
    // 格式化内容（换行转段落）
    const formattedContent = news.content.split('\n\n').map(paragraph => `<p>${paragraph}</p>`).join('');
    
    newsDetailContainer.innerHTML = `
        <h1 class="news-detail-title">${news.title}</h1>
        <div class="news-detail-meta">
            <span class="news-detail-time">发布时间：${news.publishTime}</span>
        </div>
        <img src="${news.coverImage}" alt="${news.title}" class="news-detail-cover">
        <div class="news-detail-content">
            ${formattedContent}
        </div>
    `;
}

// 初始化成员列表页面
function initMembersPage() {
    const membersListElement = document.getElementById('membersList');
    
    if (!membersListElement) return;
    
    // 排除管理员用户
    const displayMembers = users.filter(user => !user.isAdmin);
    
    if (displayMembers.length === 0) {
        membersListElement.innerHTML = '<p class="no-data">暂无成员</p>';
        return;
    }
    
    let HTML = '';
    displayMembers.forEach(member => {
        HTML += `
            <div class="member-item" data-id="${member.id}">
                <div class="member-header">
                    <div class="member-avatar">${member.name.charAt(0)}</div>
                    <div class="member-basic-info">
                        <h3 class="member-name">${member.name}</h3>
                        <p class="member-gender">${member.gender}</p>
                    </div>
                    <span class="member-expand-icon">▼</span>
                </div>
                <div class="member-details">
                    <div class="member-detail-item">
                        <span class="member-detail-label">姓名：</span>
                        <span class="member-detail-value">${member.name}</span>
                    </div>
                    <div class="member-detail-item">
                        <span class="member-detail-label">性别：</span>
                        <span class="member-detail-value">${member.gender}</span>
                    </div>
                    <div class="member-detail-item">
                        <span class="member-detail-label">年龄：</span>
                        <span class="member-detail-value">${member.age}岁</span>
                    </div>
                    <div class="member-detail-item">
                        <span class="member-detail-label">所在俱乐部：</span>
                        <span class="member-detail-value">${member.club}</span>
                    </div>
                    <div class="member-detail-item">
                        <span class="member-detail-label">场上位置：</span>
                        <span class="member-detail-value">${member.position}</span>
                    </div>
                    <div class="member-detail-item">
                        <span class="member-detail-label">球衣号码：</span>
                        <span class="member-detail-value">${member.jerseyNumber}号</span>
                    </div>
                </div>
            </div>
        `;
    });
    
    membersListElement.innerHTML = HTML;
    
    // 绑定点击展开事件
    const memberItems = membersListElement.querySelectorAll('.member-item');
    memberItems.forEach(item => {
        const header = item.querySelector('.member-header');
        header.addEventListener('click', function() {
            item.classList.toggle('expanded');
        });
    });
}

// 初始化登录页面
function initLoginPage() {
    const loginForm = document.getElementById('loginForm');
    const loginError = document.getElementById('loginError');
    
    if (!loginForm) return;
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('loginName').value.trim();
        const password = document.getElementById('loginPassword').value;
        
        // 验证用户
        const user = users.find(u => u.name === name && u.password === password);
        
        if (user) {
            // 登录成功
            currentUser = user;
            saveToStorage();
            window.location.href = 'index.html';
        } else {
            // 登录失败
            loginError.textContent = '用户名或密码错误';
            loginError.style.display = 'block';
        }
    });
}

// 初始化注册页面
function initRegisterPage() {
    const registerForm = document.getElementById('registerForm');
    const registerError = document.getElementById('registerError');
    const registerSuccess = document.getElementById('registerSuccess');
    
    if (!registerForm) return;
    
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('registerName').value.trim();
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('registerConfirmPassword').value;
        const gender = document.getElementById('registerGender').value;
        const age = parseInt(document.getElementById('registerAge').value);
        const club = document.getElementById('registerClub').value.trim();
        const position = document.getElementById('registerPosition').value;
        const jerseyNumber = parseInt(document.getElementById('registerJerseyNumber').value);
        
        // 隐藏之前的消息
        registerError.style.display = 'none';
        registerSuccess.style.display = 'none';
        
        // 验证密码
        if (password !== confirmPassword) {
            registerError.textContent = '两次输入的密码不一致';
            registerError.style.display = 'block';
            return;
        }
        
        // 验证用户名是否已存在
        if (users.find(u => u.name === name)) {
            registerError.textContent = '该用户名已被注册';
            registerError.style.display = 'block';
            return;
        }
        
        // 创建新用户
        const newUser = {
            id: users.length + 1,
            name: name,
            password: password,
            gender: gender,
            age: age,
            club: club,
            position: position,
            jerseyNumber: jerseyNumber,
            isAdmin: false
        };
        
        // 添加到用户数组
        users.push(newUser);
        saveToStorage();
        
        // 注册成功 - 保存登录信息以便跳转到首页后自动填充
        const pendingLogin = {
            name: name,
            password: password
        };
        localStorage.setItem('qiongjia_pendingLogin', JSON.stringify(pendingLogin));
        
        registerSuccess.textContent = '注册成功！即将跳转到登录...';
        registerSuccess.style.display = 'block';
        
        // 跳转到首页，自动打开登录弹窗并填充账号密码
        setTimeout(function() {
            window.location.href = 'index.html';
        }, 1500);
    });
}

// 初始化发布资讯页面
function initPublishPage() {
    // 检查是否是管理员
    if (!currentUser || !currentUser.isAdmin) {
        alert('您没有权限访问此页面');
        window.location.href = 'index.html';
        return;
    }
    
    const publishForm = document.getElementById('publishForm');
    const publishError = document.getElementById('publishError');
    const publishSuccess = document.getElementById('publishSuccess');
    const uploadBtn = document.getElementById('uploadBtn');
    const newsCover = document.getElementById('newsCover');
    const imagePreview = document.getElementById('imagePreview');
    
    let uploadedImage = null;
    
    // 绑定上传按钮点击事件
    if (uploadBtn && newsCover) {
        uploadBtn.addEventListener('click', function() {
            newsCover.click();
        });
    }
    
    // 绑定图片预览区点击事件
    if (imagePreview && newsCover) {
        imagePreview.addEventListener('click', function() {
            newsCover.click();
        });
    }
    
    // 绑定文件选择事件
    if (newsCover) {
        newsCover.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                // 检查文件类型
                if (!file.type.startsWith('image/')) {
                    alert('请选择图片文件');
                    return;
                }
                
                // 预览图片
                const reader = new FileReader();
                reader.onload = function(event) {
                    uploadedImage = event.target.result;
                    imagePreview.innerHTML = `<img src="${uploadedImage}" alt="预览">`;
                };
                reader.readAsDataURL(file);
            }
        });
    }
    
    // 绑定表单提交事件
    if (publishForm) {
        publishForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const title = document.getElementById('newsTitle').value.trim();
            const content = document.getElementById('newsContent').value.trim();
            const isCarousel = document.getElementById('newsIsCarousel').value === 'true';
            
            // 隐藏之前的消息
            publishError.style.display = 'none';
            publishSuccess.style.display = 'none';
            
            // 验证必填项
            if (!title || !content) {
                publishError.textContent = '标题和内容不能为空';
                publishError.style.display = 'block';
                return;
            }
            
            // 生成当前时间
            const now = new Date();
            const publishTime = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
            
            // 确定封面图片
            let coverImage = uploadedImage;
            if (!coverImage) {
                // 如果没有上传图片，使用默认图片
                coverImage = 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=soccer%20news%20football%20match%20sports%20article&image_size=landscape_16_9';
            }
            
            // 创建新资讯
            const newNews = {
                id: newsList.length + 1,
                title: title,
                content: content,
                coverImage: coverImage,
                publishTime: publishTime,
                isCarousel: isCarousel
            };
            
            // 添加到资讯列表（添加到开头）
            newsList.unshift(newNews);
            saveToStorage();
            
            // 发布成功
            publishSuccess.textContent = '资讯发布成功！即将跳转到资讯列表...';
            publishSuccess.style.display = 'block';
            
            // 重置表单
            publishForm.reset();
            imagePreview.innerHTML = '<span class="preview-placeholder">点击上传或拖拽图片到此处</span>';
            uploadedImage = null;
            
            // 3秒后跳转到资讯列表
            setTimeout(function() {
                window.location.href = 'news-list.html';
            }, 2000);
        });
    }
}

// 工具函数：格式化日期（如果需要）
function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    
    return `${year}-${month}-${day} ${hours}:${minutes}`;
}
