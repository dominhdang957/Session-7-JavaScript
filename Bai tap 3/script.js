let players = []
let positions = ["Thủ môn", "Hậu vệ", "Tiền vệ", "Tiền đạo"]

let total = Number(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?"))
while (!Number.isInteger(total) || total <= 0) {
    total = Number(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?"))
}

function pushPlayer(code, name, position) {
    players.push(code + "-" + name + "-" + positions[position - 1])
}

for (let i = 0; i < total; i++) {
    let code = prompt("Nhập mã cầu thủ")
    let ok = false

    while (!ok) {
        let duplicate = false
        for (let j = 0; j < players.length; j++) {
            if (players[j].split("-")[0] === code) {
                duplicate = true
                break
            }
        }
        if (!code || duplicate) {
            code = prompt("Mã cầu thủ không hợp lệ, nhập lại")
        } else {
            ok = true
        }
    }

    let name = prompt("Nhập tên cầu thủ")
    while (!name) {
        name = prompt("Nhập tên cầu thủ")
    }

    let position = Number(prompt("Nhập vị trí (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo)"))
    while (position < 1 || position > 4 || isNaN(position)) {
        position = Number(prompt("Nhập vị trí (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo)"))
    }

    pushPlayer(code, name, position)
}

function printTeamRoster() {
    console.log("Danh sách cầu thủ:")
    for (let i = 0; i < players.length; i++) {
        let p = players[i].split("-")
        console.log(
            (i + 1) + ". Mã: " +
            p[0] + " | Tên: " +
            p[1] + " | Vị trí: " +
            p[2]
        )
    }
}

printTeamRoster()
