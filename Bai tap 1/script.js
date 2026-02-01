// let playerIds = ["P001","P002","P003","P004","P005","P006","P007""P008""P009"]
// let playerPositions = ["Tiền đạo","Tiền đạo cánh trái","Tiền đạo cánh phải","Tiền vệ","Trung vệ trái","Trung vệ phải","Hậu vệ cánh","Hậu vệ giữa","Thủ môn"]
let playerCodes = []
let playerPositions = []

let n = Number(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng ?"))
while (isNaN(n) || n <= 0) {
    n = Number(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng ?"))
}

for (let i = 0; i < n; i++) {
    let code = ""
    let duplicate = true

    while (duplicate) {
        code = prompt("Nhập cầu thủ " + (i + 1) + "\nMã cầu thủ:")
        duplicate = false
        for (let j = 0; j < playerCodes.length; j++) {
            if (playerCodes[j] === code) {
                duplicate = true
                break
            }
        }
    }

    let position = Number(prompt("Vị trí (1: Thủ môn 2: Hậu vệ 3: Tiền vệ 4: Tiền đạo)"))
    while (position < 1 || position > 4 || isNaN(position)) {
        position = Number(prompt("Vị trí (1: Thủ môn 2: Hậu vệ 3: Tiền vệ 4: Tiền đạo)"))
    }

    playerCodes.push(code)
    playerPositions.push(position)
}

function printTeamRoster() {
    console.log("Đội bóng hiện tại (" + playerCodes.length + " cầu thủ):")
    for (let i = 0; i < playerCodes.length; i++) {
        let posName = ""
        if (playerPositions[i] === 1) posName = "Thủ môn"
        if (playerPositions[i] === 2) posName = "Hậu vệ"
        if (playerPositions[i] === 3) posName = "Tiền vệ"
        if (playerPositions[i] === 4) posName = "Tiền đạo"
        console.log((i + 1) + ". " + playerCodes[i] + " - " + posName)
    }
}

function findPlayersByPosition(position) {
    let indexes = []
    for (let i = 0; i < playerPositions.length; i++) {
        if (playerPositions[i] === position) {
            indexes.push(i)
        }
    }
    return indexes
}

printTeamRoster()

let findPos = Number(prompt("Nhập vị trí cầu thủ muốn đếm số lượng (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo)"))
let result = findPlayersByPosition(findPos)

let posText = ""
if (findPos === 1) posText = "Thủ môn"
if (findPos === 2) posText = "Hậu vệ"
if (findPos === 3) posText = "Tiền vệ"
if (findPos === 4) posText = "Tiền đạo"

console.log("Số cầu thủ ở vị trí " + posText + ": " + result.length)
console.log("Các chỉ số cầu thủ ở vị trí " + posText + ": " + result.join(", "))
