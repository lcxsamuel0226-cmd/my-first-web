
        // JavaScript：這裡負責邏輯
        function changeMood() {
            const moods = [
                { msg: "VS Code 真好用！", color: "#007acc" }, // 綠色
                { msg: "8787", color: "#FFFF37" }, // 紅色
                { msg: "8787", color: "#467500" }, // 藍色
                { msg: "8787", color: "#FFFF37" },   // 紫色
                { msg: "8787", color: "#467500" }   // 橘色
            ];

            // 隨機選一個心情
            const randomIndex = Math.floor(Math.random() * moods.length);
            const selected = moods[randomIndex];

            // 透過 DOM 修改內容
            document.getElementById('message').innerText = selected.msg;
            document.body.style.backgroundColor = selected.color;
        }
