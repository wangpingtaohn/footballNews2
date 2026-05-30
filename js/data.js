// 模拟数据存储

// 用户数据
const users = [
    {
        id: 1,
        name: 'admin',
        password: 'admin123',
        gender: '男',
        age: 35,
        club: '联赛组委会',
        position: '管理员',
        jerseyNumber: 0,
        isAdmin: true,
        displayName: '管理员'
    },
    {
        id: 2,
        name: 'zhangsan',
        password: '123456',
        gender: '男',
        age: 25,
        club: '海口FC',
        position: '前锋',
        jerseyNumber: 10,
        isAdmin: false,
        displayName: '张三'
    },
    {
        id: 3,
        name: 'lisi',
        password: '123456',
        gender: '男',
        age: 23,
        club: '三亚联队',
        position: '中场',
        jerseyNumber: 8,
        isAdmin: false,
        displayName: '李四'
    },
    {
        id: 4,
        name: 'wangwu',
        password: '123456',
        gender: '男',
        age: 28,
        club: '琼海竞技',
        position: '后卫',
        jerseyNumber: 4,
        isAdmin: false,
        displayName: '王五'
    }
];

// 资讯数据
const newsList = [
    {
        id: 1,
        title: '2026赛季琼甲足球联赛即将开幕',
        content: '2026赛季琼甲足球联赛将于3月15日正式拉开帷幕。本赛季共有16支球队参赛，分为两个小组进行常规赛。联赛组委会表示，本赛季将继续加强赛事管理，提高比赛质量，为球迷们呈现更加精彩的足球盛宴。\n\n据悉，本赛季的开幕式将在海口市足球训练基地举行，届时将有精彩的文艺表演和球星见面会。各支球队也都在积极备战，期待在新赛季取得好成绩。\n\n联赛组委会主席在接受采访时表示："我们致力于打造海南省最高水平的业余足球联赛，为海南足球事业的发展贡献力量。本赛季我们将引入更多的专业裁判和先进的赛事管理系统，确保比赛的公平公正。"',
        coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=soccer%20stadium%20opening%20ceremony%20football%20match%20professional%20sports%20venue&image_size=landscape_16_9',
        publishTime: '2026-03-01 10:00',
        isCarousel: true
    },
    {
        id: 2,
        title: '海口FC队签下新外援，实力大增',
        content: '海口FC俱乐部今日宣布，球队已成功签下前中超球员李明。李明曾效力于多家中超俱乐部，拥有丰富的比赛经验。他的加盟将大大增强海口FC队的中场实力。\n\n李明在签约仪式上表示："非常高兴能够加入海口FC队。我了解到琼甲联赛的竞争非常激烈，我会尽我所能帮助球队取得好成绩。希望能够和队友们一起为球迷们奉献精彩的比赛。"\n\n海口FC队主教练表示："李明是一名非常优秀的球员，他的技术和经验都非常出色。他的到来将提升我们球队的整体实力，我相信他能够很快融入球队。"',
        coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=soccer%20player%20signing%20contract%20football%20club%20professional%20athlete&image_size=landscape_16_9',
        publishTime: '2026-02-28 14:30',
        isCarousel: true
    },
    {
        id: 3,
        title: '联赛裁判培训会议顺利召开',
        content: '为确保2026赛季琼甲足球联赛的顺利进行，联赛组委会今日组织召开了裁判培训会议。来自全省各地的30名裁判员参加了此次培训。\n\n培训内容包括最新足球规则解读、裁判执法技巧、比赛管理等方面。组委会特别邀请了国家级裁判讲师进行授课，旨在提高裁判员的执法水平。\n\n联赛裁判委员会主任表示："裁判员是比赛公平公正的保障。我们希望通过此次培训，让所有裁判员都能够熟练掌握最新的规则，提高执法水平，为联赛的顺利进行保驾护航。"',
        coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=soccer%20referee%20training%20meeting%20football%20officials%20conference%20room&image_size=landscape_16_9',
        publishTime: '2026-02-25 09:00',
        isCarousel: false
    },
    {
        id: 4,
        title: '三亚联队召开新赛季誓师大会',
        content: '三亚联队今日在俱乐部训练基地召开了2026赛季誓师大会。球队全体队员、教练组成员以及俱乐部高层出席了会议。\n\n俱乐部主席在会上发表了热情洋溢的讲话，他回顾了球队上赛季的表现，并对新赛季提出了明确的目标。他表示："上赛季我们取得了第三名的好成绩，新赛季我们的目标是冲击冠军。我相信球队有这个实力。"\n\n球队队长也代表全体队员发言，表示将全力以赴，为俱乐部荣誉而战。队员们纷纷在誓师横幅上签名，表达了对新赛季的信心和决心。',
        coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=soccer%20team%20oath%20ceremony%20football%20players%20gathering%20motivational&image_size=landscape_16_9',
        publishTime: '2026-02-20 16:00',
        isCarousel: false
    },
    {
        id: 5,
        title: '联赛青少年足球训练营正式启动',
        content: '为推动海南足球事业的发展，培养足球后备人才，琼甲足球联赛组委会今日正式启动了青少年足球训练营项目。该项目将面向全省招收8-16岁的青少年足球爱好者。\n\n训练营将聘请专业足球教练团队，提供系统化的足球训练课程。训练内容包括基本技术训练、战术意识培养、体能训练等方面。表现优秀的学员将有机会参加与职业俱乐部梯队的交流比赛。\n\n组委会负责人表示："青少年是足球事业的未来。我们希望通过这个训练营，发现和培养更多的足球人才，为海南足球的长远发展打下坚实基础。"',
        coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=kids%20soccer%20training%20camp%20young%20football%20players%20coaching%20field&image_size=landscape_16_9',
        publishTime: '2026-02-15 11:30',
        isCarousel: true
    },
    {
        id: 6,
        title: '琼海竞技队引进先进训练设备',
        content: '琼海竞技俱乐部近日斥巨资引进了一批先进的足球训练设备，包括体能监测系统、技术分析软件、康复理疗设备等。这些设备将大大提升球队的训练水平。\n\n俱乐部技术总监介绍说："这些设备可以帮助我们更科学地制定训练计划，监测队员的身体状况，分析比赛数据。这将使我们的训练更加高效、更加科学。"\n\n队员们对新设备也充满期待。一名主力队员表示："有了这些先进设备，我们可以更好地了解自己的身体状况，及时调整训练强度，避免伤病。这对我们来说是非常大的帮助。"',
        coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=soccer%20training%20equipment%20modern%20fitness%20technology%20sports%20science&image_size=landscape_16_9',
        publishTime: '2026-02-10 09:30',
        isCarousel: false
    }
];

// 当前登录用户
let currentUser = null;

// 从localStorage读取数据
function loadFromStorage() {
    // 读取用户数据
    const storedUsers = localStorage.getItem('qiongjia_users');
    if (storedUsers) {
        try {
            const parsedUsers = JSON.parse(storedUsers);
            // 以localStorage中的数据为准，但确保默认用户存在
            // 创建一个以name为key的Map，方便查找
            const userMap = new Map();
            
            // 先添加localStorage中的用户
            parsedUsers.forEach(user => {
                userMap.set(user.name, user);
            });
            
            // 确保默认用户存在（如果localStorage中没有，就添加默认的）
            const defaultUsers = [
                {
                    id: 1,
                    name: 'admin',
                    password: 'admin123',
                    gender: '男',
                    age: 35,
                    club: '联赛组委会',
                    position: '管理员',
                    jerseyNumber: 0,
                    isAdmin: true,
                    displayName: '管理员'
                },
                {
                    id: 2,
                    name: 'zhangsan',
                    password: '123456',
                    gender: '男',
                    age: 25,
                    club: '海口FC',
                    position: '前锋',
                    jerseyNumber: 10,
                    isAdmin: false,
                    displayName: '张三'
                }
            ];
            
            defaultUsers.forEach(defaultUser => {
                if (!userMap.has(defaultUser.name)) {
                    userMap.set(defaultUser.name, defaultUser);
                }
            });
            
            // 转换回数组
            const mergedUsers = Array.from(userMap.values());
            
            // 按id排序
            mergedUsers.sort((a, b) => a.id - b.id);
            
            // 更新用户数组
            users.length = 0;
            users.push(...mergedUsers);
        } catch (e) {
            console.error('解析用户数据失败:', e);
        }
    }
    
    // 读取资讯数据
    const storedNews = localStorage.getItem('qiongjia_news');
    if (storedNews) {
        try {
            const parsedNews = JSON.parse(storedNews);
            // 合并默认资讯和存储的资讯
            const mergedNews = [...newsList];
            parsedNews.forEach(storedNewsItem => {
                if (!mergedNews.find(n => n.id === storedNewsItem.id)) {
                    mergedNews.unshift(storedNewsItem);
                }
            });
            // 更新资讯数组
            newsList.length = 0;
            newsList.push(...mergedNews);
        } catch (e) {
            console.error('解析资讯数据失败:', e);
        }
    }
    
    // 自动恢复登录状态，确保用户在页面刷新或切换标签页时保持登录
    const storedCurrentUser = localStorage.getItem('qiongjia_currentUser');
    if (storedCurrentUser) {
        currentUser = JSON.parse(storedCurrentUser);
    }
}

// 保存数据到localStorage
function saveToStorage() {
    localStorage.setItem('qiongjia_users', JSON.stringify(users));
    localStorage.setItem('qiongjia_news', JSON.stringify(newsList));
    if (currentUser) {
        localStorage.setItem('qiongjia_currentUser', JSON.stringify(currentUser));
    } else {
        localStorage.removeItem('qiongjia_currentUser');
    }
}

// 初始化加载数据
loadFromStorage();
