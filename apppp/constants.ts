import { User, UserRole, Post, ForumThread, ChatSession, Comment } from './types';

export const CURRENT_USER_ID = '2403210228';

// Specific user per requirements
export const MOCK_CURRENT_USER: User = {
  id: CURRENT_USER_ID,
  studentId: '2403210228',
  name: 'LJQ',
  nickname: 'LJQ', 
  // Mob Psycho 100 style / Anime Avatar
  avatar: `https://api.fw1028.top/acg.php?return=img&id=${CURRENT_USER_ID}`, 
  major: '大数据管理与应用',
  role: UserRole.ADMIN,
  bio: '大数据24级 | 兴趣使然的管理员 | 承接数据分析',
  friends: ['101', '102', '103']
};

export const MOCK_USERS: Record<string, User> = {
  [CURRENT_USER_ID]: MOCK_CURRENT_USER,
  '101': {
    id: '101',
    studentId: '2403210001',
    name: '路飞',
    nickname: '草帽船长',
    avatar: 'https://api.fw1028.top/acg.php?return=img&id=luffy_gear5',
    major: '食品科学与工程',
    role: UserRole.STUDENT,
    bio: '信院食堂的肉我全包了！🍖'
  },
  '102': {
    id: '102',
    studentId: '2403210002',
    name: '炭治郎',
    nickname: '卖炭少年',
    avatar: 'https://api.fw1028.top/acg.php?return=img&id=tanjiro_demon',
    major: '历史学',
    role: UserRole.STUDENT,
    bio: '诚招剑道社新成员，有意私聊！'
  },
  '103': {
    id: '103',
    studentId: '2403210003',
    name: '杰诺斯',
    nickname: '魔鬼改造人',
    avatar: 'https://api.fw1028.top/acg.php?return=img&id=genos_s',
    major: '机械工程自动化',
    role: UserRole.STUDENT,
    bio: '寻找埼玉老师中... | 机械维修接单'
  },
  '104': {
    id: '104',
    studentId: '2403210004',
    name: '埼玉',
    nickname: '秃头披风侠',
    avatar: 'https://api.fw1028.top/acg.php?return=img&id=saitama_ok',
    major: '体育教育',
    role: UserRole.STUDENT,
    bio: '超市特卖日记得叫我。'
  },
  'admin': {
    id: 'admin',
    studentId: '000001',
    name: '教务处',
    nickname: '官方教务通知',
    avatar: 'https://api.fw1028.top/acg.php?return=img&id=admin_badge',
    major: '行政',
    role: UserRole.ADMIN,
    bio: '发布学校官方通知'
  }
};

export const MOCK_POSTS: Post[] = [
  {
    id: 'p1',
    userId: '101',
    content: '【失物招领】谁把饭卡落在二食堂了？卡套是海贼王的，已经放在食堂阿姨那里了，速去领取！别饿着肚子上晚修啊！🍱 #失物招领 #二食堂',
    // Scenery/Game wallpaper
    images: [
        'https://api.fw1028.top/game_wallpaper.php?return=img&id=canteen_lost', 
    ],
    likes: 42,
    comments: 2,
    timestamp: '15分钟前',
    type: 'image'
  },
  {
    id: 'p2',
    userId: '103',
    content: '图书馆四楼的空调是不是坏了？热得我的散热风扇一直在转。另外，有人捡到我的机械臂零件吗？🔩 #图书馆 #吐槽',
    likes: 156,
    comments: 1,
    timestamp: '1小时前',
    type: 'text'
  },
  {
    id: 'p3',
    userId: CURRENT_USER_ID, 
    content: '大数据导论的大作业有人组队吗？缺一个会做前端展示的同学，后端和数据清洗我包了。有意向的评论区扣1或者私聊！💻📊 #组队 #大数据',
    // Tech/Game wallpaper
    images: ['https://api.fw1028.top/game_wallpaper.php?return=img&id=coding_setup'], 
    likes: 28,
    comments: 1,
    timestamp: '2小时前',
    type: 'image'
  },
  {
    id: 'p4',
    userId: '104',
    content: '学校附近的那个超市今天鸡蛋打五折！有没有人一起去抢？跑得快的优先。🏃‍♂️💨',
    likes: 892,
    comments: 0,
    timestamp: '3小时前',
    type: 'text'
  }
];

export const MOCK_COMMENTS: Comment[] = [
  {
    id: 'c1',
    postId: 'p1',
    userId: '102',
    content: '这就去帮你看看，如果是我的我就帮你收着！',
    timestamp: '10分钟前',
    likes: 5
  },
  {
    id: 'c2',
    postId: 'p1',
    userId: '104',
    content: '食堂阿姨那里好多卡，上次我也找了半天。',
    timestamp: '5分钟前',
    likes: 2
  },
  {
    id: 'c3',
    postId: 'p2',
    userId: '101',
    content: '确实热，建议带个小风扇。',
    timestamp: '50分钟前',
    likes: 12
  },
  {
    id: 'c4',
    postId: 'p3',
    userId: '103',
    content: '我来！Python/Java都会，数据分析满绩点。',
    timestamp: '1小时前',
    likes: 8,
    image: 'https://api.fw1028.top/acg.php?return=img&id=code_screenshot'
  }
];

export const MOCK_THREADS: ForumThread[] = [
  {
    id: 't1',
    title: '【教务处】关于2024-2025学年第一学期期末考试安排的通知',
    content: '各位同学请注意，期末考试将于第18周正式开始，具体考场安排请登录教务系统查询。请大家遵守考场纪律...',
    authorId: 'admin',
    category: 'Campus',
    replies: 245,
    views: 12053,
    isTop: true,
    timestamp: '置顶'
  },
  {
    id: 't2',
    title: '求助：线性代数期中考太难了吧！',
    content: '最后两道大题完全没思路，有没有学霸能分享一下解题过程？另外求推荐靠谱的线代网课！😭',
    authorId: '102',
    category: 'Study',
    replies: 34,
    views: 560,
    timestamp: '10分钟前'
  },
  {
    id: 't3',
    title: '出闲置：罗技G502鼠标，99新',
    content: '买来没怎么用，最近忙着考研没时间打游戏了。80出，信院宿舍楼下面交。',
    authorId: '103',
    category: 'Trade',
    replies: 12,
    views: 189,
    timestamp: '45分钟前'
  },
  {
    id: 't4',
    title: '有没有人觉得今晚的月色真美？',
    content: '操场散步随手拍了一张，感觉可以直接做壁纸了。大家晚安。🌙',
    authorId: '101',
    category: 'Campus',
    replies: 88,
    views: 1200,
    timestamp: '2小时前'
  }
];

export const MOCK_CHATS: ChatSession[] = [
  {
    id: 'c1',
    partnerId: '101',
    lastMessage: '路飞：周末去市区吃自助餐吗？听说新开了一家！',
    unreadCount: 3,
    timestamp: '11:20'
  },
  {
    id: 'c2',
    partnerId: '102',
    lastMessage: '炭治郎：历史课的笔记我整理好了，发你一份？',
    unreadCount: 1,
    timestamp: '09:30'
  },
  {
    id: 'c3',
    partnerId: '103',
    lastMessage: '杰诺斯：LJQ，你的代码逻辑有点问题，我帮你优化了一下。',
    unreadCount: 0,
    timestamp: '昨天'
  },
  {
    id: 'c4',
    partnerId: '104',
    lastMessage: '埼玉：借我五块钱买饮料，忘带钱包了。',
    unreadCount: 0,
    timestamp: '周一'
  }
];