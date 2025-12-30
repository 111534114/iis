const LOGIN_PAGE = "login.html";

function getUser() {
    return JSON.parse(localStorage.getItem("loginUser"));
}

function requireLogin() {
    const user = getUser();
    if (!user) {
        window.location.replace(LOGIN_PAGE);
    }
    return user;
}

function requireStudent() {
    const user = requireLogin();
    if (user.role !== "student") {
        window.location.replace(LOGIN_PAGE);
    }
    return user;
}

function requireReviewer() {
    const user = requireLogin();
    if (user.role !== "reviewer") {
        window.location.replace(LOGIN_PAGE);
    }
    return user;
}

// ✅ 登出：只清除登入狀態，不影響請假資料
function logout() {
    localStorage.removeItem("loginUser");
    window.location.replace(LOGIN_PAGE);
}
