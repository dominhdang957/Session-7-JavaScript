let players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Thị B-Hậu vệ",
    "P003-Lê Văn C-Hậu vệ",
    "P004-Phạm Văn D-Tiền vệ",
    "P005-Hoàng Thị E-Tiền đạo",
    "P006-Vũ Minh F-Tiền đạo",
    "P007-Đặng Văn G-Thủ môn"
]

function printTeamRoster() {
    console.log("Danh sách cầu thủ:")
    for (let i = 0; i < players.length; i++) {
        let [id, name, position] = players[i].split("-")
        console.log(
            (i + 1) + ". " +
            id + " | " +
            name + " | " +
            position
        )
    }
}

function countPlayerByPosition(players) {
    let result = {}
    for (let i = 0; i < players.length; i++) {
        let position = players[i].split("-")[2]
        result[position] = (result[position] || 0) + 1
    }
    return result
}

function hasGoalkeeper() {
    for (let i = 0; i < players.length; i++) {
        if (players[i].endsWith("Thủ môn")) {
            return true
        }
    }
    return false
}

printTeamRoster()

let counts = countPlayerByPosition(players)
console.log("Số lượng cầu thủ theo vị trí:")
for (let key in counts) {
    console.log(key + ": " + counts[key])
}

console.log("Có thủ môn không:", hasGoalkeeper())
