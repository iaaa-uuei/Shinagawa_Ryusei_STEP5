var counter = 0;
var loopCounter = 1;

function highlighted(){
    var message = document.getElementById('message').value;
    if(message.trim() === ''){
        alert("入力値が空です。");
        return;
    }

    var messageTable = document.getElementById('messageTable');

    //新しい行を作る
    var newRow = messageTable.insertRow(-1); //-1は最後尾への追加

    //3つのセルを作る
    var cellNo = newRow.insertCell(0);
    var cellText = newRow.insertCell(1);
    var cellDel = newRow.insertCell(2);

    //値を入れる
    cellNo.textContent = messageTable.rows.length - 1; //行番号
    cellText.textContent = message;
    
    //削除ボタンを追加
    var delBtn = document.createElement('input');
    delBtn.type = 'button';
    delBtn.value = '削除';

    delBtn.onclick = function(){
        //自分の行を消す
        messageTable.deleteRow(newRow.rowIndex);
        renumberRows(); //削除後の数字の順番を整列し直す関数
        counter--;

        if(counter < 3){
            createBtn = document.getElementById('createButton');
            createBtn.style.display = "inline-block";
        }
    };

    cellDel.appendChild(delBtn);

    //番号振り直し
    renumberRows();

    var contentDiv = document.getElementById('output');
    contentDiv.classList.toggle('highlighted');

    counter++;
    if(counter >= 3){
        createBtn = document.getElementById('createButton');
        createBtn.style.display = "none";
    }

    //設問7用の条件分岐:表示を押すたびにループが進み、5までカウントしたらそれで終わり
    if(loopCounter <= 5){
        console.log(`ループ回数 ${loopCounter} 回目`);
        loopCounter++;
    }
}

function renumberRows(){
    var table = document.getElementById('messageTable');

    //0行目はヘッダー
    for(var i=1; i<table.rows.length; i++){
        table.rows[i].cells[0].textContent = i;
    }
}

var colors = ['lightblue', 'lightgreen', 'lightcoral'];
var colorCounter = 0

function colorChange(){
    var main = document.getElementById('main');
    main.style.background = colors[colorCounter];

    colorCounter = (colorCounter + 1) % colors.length;
}