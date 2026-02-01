let namePlayer = []
let goalsPlayer = []
let choice = 0


let addPlayer = (manyplayer) => {
    let name = 0
    let goal = 0
    for (let i = 0;i < manyplayer;i++) {
    name = prompt("Nhập vào tên cầu thủ")
    goal = Number(prompt("Nhập vào số bàn thắng tương ứng"))
    namePlayer.push(name)
    goalsPlayer.push(goal)
    }
    
        console.log("Đã thêm thành công")
}

let showSquad = () => {
    for (let i = 0; i < namePlayer.length;i++) {
        console.log(`${i+1}. ${namePlayer[i]} - ${goalsPlayer[i]} bàn`)
    }
}


const getTotalGoals = function () {
    let sum = 0
    for (let i = 0; i < goalsPlayer.length;i++) {
        sum += goalsPlayer[i]
    }
    return sum ;

}



let flag = 0
let findMostGoals = () => {
    let max = 0
    
    for (let i = 0; i < goalsPlayer.length;i++) {
        if (max < goalsPlayer[i]) {
            max = goalsPlayer[i]
            flag = i
        }
    }
    return max ;
}


do {
    choice = Number (prompt(
        "---Quản Lý đội bóng RealMarid---\n"+
        "1. Nhập cầu thủ mới\n"+
        "2. Xem danh sách đội hình\n"+
        "3. Xem thành tích toàn đội\n"+
        "4. Tìm vua phá lưới\n"+
        "0. Thoát\n"+
        "Nhập lựa chọn của bạn"
    ))
    switch (choice) {
        case 1: {
            let manyplayer = Number(prompt("Bạn muốn nhập vào bao nhiêu cầu thủ vào Đội tuyển REALMARID"))
            addPlayer(manyplayer)
            break;
        }
        case 2: {
            showSquad();
            break
        }
        case 3: {
            console.log("Tổng số bàn thắng của đội Real: " + getTotalGoals())
            break
        }
        case 4: {
            let maxGoals = findMostGoals();
            console.log(`Vua phá lưới CupC1 là : ${namePlayer[flag]} - ${maxGoals} bàn`)
            break
        }
        case 0: {
            break
        }
    
        default:
            break;
    }
}while (choice !== 0)
