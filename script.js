// ===============================
// script.js｜請假資料處理（最終穩定版）
// ===============================

document.addEventListener("DOMContentLoaded", () => {

    const user = JSON.parse(localStorage.getItem("loginUser"));
    const form = document.getElementById("leaveForm");
    const tableBody = document.querySelector("#recordTable tbody");

    // ===============================
    // 📌 顯示請假紀錄
    // ===============================
    if (tableBody) {
        const records = JSON.parse(localStorage.getItem("leaveRecords") || "[]");
        tableBody.innerHTML = "";

        records.forEach((r, index) => {

            // ===============================
            // 👨‍🏫 批改人：看全部
            // ===============================
            if (user.role === "reviewer") {
                const row = document.createElement("tr");

                const disabled = r.status !== "待審核" ? "disabled" : "";

                row.innerHTML = `
                    <td>${r.name}</td>
                    <td>${r.date}</td>
                    <td>${r.reason}</td>
                    <td>${r.status}</td>
                    <td>
                        <button type="button" onclick="approve(${index})" ${disabled}>核准</button>
                        <button type="button" onclick="reject(${index})" ${disabled}>退回</button>
                        <button type="button" onclick="deleteRecord(${index})">刪除</button>
                    </td>
                `;
                tableBody.appendChild(row);
            }

            // ===============================
            // 🧑‍🎓 學生：只看自己的
            // ===============================
            if (user.role === "student" && r.name === user.username) {

                let color = "#666";
                if (r.status === "已核准") color = "green";
                if (r.status === "已退回") color = "red";

                // 👉 只有「待審核」才能刪
                const deleteBtn =
                    r.status === "待審核"
                        ? `<button type="button" onclick="deleteRecord(${index})"
                                   style="background:#dc3545;color:white;border:none;
                                          padding:6px 10px;border-radius:5px;cursor:pointer;">
                               刪除
                           </button>`
                        : "";

                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${r.date}</td>
                    <td>${r.reason}</td>
                    <td style="color:${color}; font-weight:bold;">
                        ${r.status}
                    </td>
                    <td>${deleteBtn}</td>
                `;
                tableBody.appendChild(row);
            }
        });
    }

    // ===============================
    // 📌 請假申請（apply.html）
    // ===============================
    if (form && user.role === "student") {
        document.getElementById("name").value = user.username;

        form.addEventListener("submit", e => {
            e.preventDefault();

            const date = document.getElementById("date").value;
            const reason = document.getElementById("reason").value.trim();

            if (!date || !reason) {
                alert("請完整填寫所有欄位！");
                return;
            }

            const newRecord = {
                name: user.username,
                date,
                reason,
                status: "待審核"
            };

            const records = JSON.parse(localStorage.getItem("leaveRecords") || "[]");
            records.push(newRecord);
            localStorage.setItem("leaveRecords", JSON.stringify(records));

            document.getElementById("message").textContent = "✅ 請假申請已送出！";
            form.reset();

            setTimeout(() => {
                document.getElementById("message").textContent = "";
            }, 3000);
        });
    }
});

// ===============================
// ✍️ 審核功能（批改人）
// ===============================
function approve(index) {
    const records = JSON.parse(localStorage.getItem("leaveRecords"));
    records[index].status = "已核准";
    localStorage.setItem("leaveRecords", JSON.stringify(records));
    location.reload();
}

function reject(index) {
    const records = JSON.parse(localStorage.getItem("leaveRecords"));
    records[index].status = "已退回";
    localStorage.setItem("leaveRecords", JSON.stringify(records));
    location.reload();
}

// ===============================
// 🗑️ 刪除請假紀錄
// ===============================
function deleteRecord(index) {
    if (!confirm("確定要刪除這筆請假紀錄嗎？")) return;

    const records = JSON.parse(localStorage.getItem("leaveRecords"));
    records.splice(index, 1);
    localStorage.setItem("leaveRecords", JSON.stringify(records));
    location.reload();
}
