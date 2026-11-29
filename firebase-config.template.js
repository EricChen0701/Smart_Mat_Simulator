// Firebase 配置檔案
// Firebase Configuration File
// 
// ⚠️ 警告：此檔案包含敏感資訊，不應推送到 GitHub
// ⚠️ Warning: This file contains sensitive information and should NOT be pushed to GitHub
// 
// 本檔案已加入 .gitignore，請勿移除
// This file is included in .gitignore, do not remove it

const firebaseConfig = {
    apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
    authDomain: "your-project-id.firebaseapp.com",
    databaseURL: "https://your-project-id-default-rtdb.firebaseio.com/",
    projectId: "your-project-id",
    storageBucket: "your-project-id.appspot.com",
    messagingSenderId: "123456789012",
    appId: "1:123456789012:web:abcdef123456789012345"
};

// 匯出配置供其他檔案使用
// Export configuration for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = firebaseConfig;
}