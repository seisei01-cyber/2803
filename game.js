"use strict";
//canvas用関数
let canvas,ctx;

//blueに関する関数
let img_blue; //画像用
let blue_x,blue_y; //x,y座標用
let blue_speed=1; //落下速度用
let blue_hp; //hp用
let blue_wait=30; //落下待ち時間用

let img_kuma;
let kuma_x,kuma_y;
let kuma_speed=1;
let kuma_hp;
let kuma_wait=30;

let img_garakuta;
let garakuta_x,garakuta_y;
let garakuta_speed=1;
let garakuta_hp;
let garakuta_wait=30;

let img_neko;
let neko_x,neko_y;
let neko_speed=1;
let neko_hp;
let neko_wait=30;

let img_obake;
let obake_x,obake_y;
let obake_speed=1;
let obake_hp;
let obake_wait=30;

//playerに関する変数
let img_player;//画像用
let player_x,player_y;//x,y座標用
let player_speed=0;//現在の速度
let player_kasoku=0.3;//加速度
let player_gennsoku=0.15;//原則量
let player_max_speed=10;//最高速度

//キー入力の初期化と押された時と離れた時の状態
let keys=[];//全キーを管理する配列
//キーが押された
window.addEventListener("keydown",(e)=>{
    keys[e.code]=true;
});
//キーが離された
window.addEventListener("keyup",(e)=>{
    keys[e.code]=false;
});

let score=0;

let time=60;
let count=0;

let game_mode=0;

let get=new Audio("kawa.mp3");
let toru=new Audio("dame.mp3");

//canvasに描画する関数
function redraw(){
    //canvasの画像を一旦クリア
    ctx.clearRect(0,0,canvas.width,canvas.height);

    ctx.font="40px 'Hiragino Kaku Gothic ProN'";
    ctx.textBaseline="middle";
    ctx.textAlign="center";
    ctx.fillStyle="#fff";
    
    //playerを描画
    ctx.drawImage(img_player,player_x,player_y);
    //blueを描画
    if(blue_hp==1){
        ctx.drawImage(img_blue,blue_x,blue_y);
    }
    if(kuma_hp==1){
        ctx.drawImage(img_kuma,kuma_x,kuma_y);
    }
    if(garakuta_hp==1){
        ctx.drawImage(img_garakuta,garakuta_x,garakuta_y);
    }
    if(neko_hp==1){
        ctx.drawImage(img_neko,neko_x,neko_y);
    }
    if(obake_hp==1){
        ctx.drawImage(img_obake,obake_x,obake_y);
    }
    
    ctx.font="30px 'MSゴシック'";
    ctx.fillStyle="#fff";
    ctx.textAlign="right";
    ctx.textBaseline="top";
    ctx.fillText(score,canvas.width-10,10);

    ctx.font="30px 'Hiragino Kaku Gothic ProN'";
    ctx.fillStyle="#fff";
    ctx.textAlign="left";
    ctx.textBaseline="top";
    ctx.fillText(time,110,10);

    let nokori_text="残り時間：";
    ctx.font="20px 'Hiragino Kaku Gothic ProN'";
    ctx.fillStyle="#fff";
    ctx.textAlign="left";
    ctx.textBaseline="top";
    ctx.fillText(nokori_text,10,15);
}

//blueの落下関数
function blue_drop(){
    blue_speed*=1.015; //落下速度
    //落下待ち時間が60でhpが1ならblueは落下する
    if(blue_wait==30 && blue_hp==1){
        blue_y+=blue_speed;
        //y座標がcanvasの高さ以下になったら
        //blueのy座標を-60（上辺よりも上の位置）にし、
        //hpも0にする（線画されない）
        if(blue_y>540){
            blue_x=Math.floor(Math.random()*610);
            blue_y=-60;
            blue_hp=0;
            blue_speed=1;
        }
    }
    //blueのhpがゼロになったら落下待ち時間を1ずつ減らす
    if(blue_hp==0){
        blue_wait--;
    }
    //落下待ち時間が0よりも小さくなったら
    //hpを1にし、待ち時間も60に戻す
    if(blue_wait<0){
        blue_hp=1;
        blue_wait=30;
    }
}

function kuma_drop(){
    kuma_speed*=1.025;
    if(kuma_wait==30 && kuma_hp==1){
        kuma_y+=kuma_speed;
        if(kuma_y>540){
            kuma_x=Math.floor(Math.random()*610);
            kuma_y=-60;
            kuma_hp=0;
            kuma_speed=1;
        }
    }
    if(kuma_hp==0){
        kuma_wait--;
    }
    if(kuma_wait<0){
        kuma_hp=1;
        kuma_wait=30;
    }
}

function garakuta_drop(){
    garakuta_speed*=1.020;
    if(garakuta_wait==30 && garakuta_hp==1){
        garakuta_y+=garakuta_speed;
        if(garakuta_y>540){
            garakuta_x=Math.floor(Math.random()*610);
            garakuta_y=-60;
            garakuta_hp=0;
            garakuta_speed=1;
        }
    }
    if(garakuta_hp==0){
        garakuta_wait--;
    }
    if(garakuta_wait<0){
        garakuta_hp=1;
        garakuta_wait=30;
    }
}

function neko_drop(){
    neko_speed*=1.050;
    if(neko_wait==30 && neko_hp==1){
        neko_y+=neko_speed;
        if(neko_y>540){
            neko_x=Math.floor(Math.random()*610);
            neko_y=-60;
            neko_hp=0;
            neko_speed=1;
        }
    }
    if(neko_hp==0){
        neko_wait--;
    }
    if(neko_wait<0){
        neko_hp=1;
        neko_wait=30;
    }
}
function obake_drop(){
    obake_speed*=1.050;
    if(obake_wait==30 && obake_hp==1){
        obake_y+=obake_speed;
        if(obake_y>540){
            obake_x=Math.floor(Math.random()*610);
            obake_y=-60;
            obake_hp=0;
            obake_speed=1;
        }
    }
    if(obake_hp==0){
        obake_wait--;
    }
    if(obake_wait<0){
        obake_hp=1;
        obake_wait=30;
    }
}

//playerの移動関数
function move_player(){
    //右矢印が押されたら右に加速しながら移動
    if(keys["ArrowRight"]){
        player_speed+=player_kasoku;
    }
    //左矢印が押されたら左に加速しながら移動
    if(keys["ArrowLeft"]){
        player_speed-=player_kasoku;
    }
    //右移動時の最高速度を10に固定
    if(player_speed>player_max_speed){
        player_speed=player_max_speed;
    }
    //左移動時の最高速度を-10に固定
    if(player_speed<-player_max_speed){
        player_speed=-player_max_speed;
    }
    //右矢印キーと左矢印キーの両方が押されていない場合は次第に減速
    if(!keys["ArrowRight"]&&!keys["ArrowLeft"]){
        //右移動時の減速
        if(player_speed>0){
            player_speed-=player_gennsoku;
            //プレイヤーの速度が0より小さくなったら0にする
            if(player_speed<0){
                player_speed=0;
            }
        }
        //左移動時の減速
        if(player_speed<0){
            player_speed+=player_gennsoku;
            //プレイヤーの速度が0よりも大きくなったら0にする
            if(player_speed>0){
                player_speed=0;
            }
        }
    }
    //プレイヤーの位置を更新する
    player_x+=player_speed;
    //プレイヤーがキャンバスの右端を超えたら左端から現れる
    if(player_x>canvas.width){
            player_x=0-img_player.width;
    }
    //プレイヤーがキャンバスの左端を超えたら右端から現れる
    if(player_x<0-img_player.width){
            player_x=canvas.width;
    }
}

function countdown(){
    count++;
    if(count>=60){
        time--;
        count=0;
    }
    if(time<=0){
        time=0;
        game_mode=2;
    }
}

function hit_check(x1,y1,object1,x2,y2,object2){
    if(x1<=(x2+object2.width)&&x2<=(x1+object1.width)&&y1<=(y2+object2.height)&&y2<=(y1+object1.height)){
        return true;
    }else{
        return false;
    }
}

function title(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.font="50px 'Hiragino Kaku Gothic ProN'";
    ctx.textBaseline="middle";
    ctx.textAlign="center";
    ctx.fillStyle="#fff";
    let result_text="可愛いを拾って"
    ctx.fillText(result_text,canvas.width/2,200);
    ctx.font="30px 'Hiragino Kaku Gothic ProN'";
    let tokuten_text="スペースキーでゲーム開始"
    ctx.fillText(tokuten_text,canvas.width/2,canvas.height/2+80);
    let setumei_text="Enterキーで説明画面へ"
    ctx.fillText(setumei_text,canvas.width/2,canvas.height/2+140);
    if(keys["Space"]){
        game_mode=1;
    }
     if(keys["Enter"]){
        game_mode=3;
        keys["Enter"] = false;
    }
}

function result(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.font="40px 'Hiragino Kaku Gothic ProN'";
    ctx.textBaseline="middle";
    ctx.textAlign="center";
    ctx.fillStyle="#fff";
    let result_text="タイムアップ！"
    ctx.fillText(result_text,canvas.width/2,canvas.height/2-60);
    let tokuten_text="スコア"+score;
    ctx.fillText(tokuten_text,canvas.width/2,canvas.height/2+40);
}

function setumei(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.font="30px'Hiragino Kaku Gothuc ProN'";
    ctx.textBaseline="middle";
    ctx.textAlign="center";
    ctx.fillStyle="#fff";
    let midasi_text="操作説明";
    ctx.fillText(midasi_text,canvas.width/2,50);

    ctx.font="20px'Hiragino Kaku Gothuc ProN'";
    ctx.textBaseline="middle";
    ctx.textAlign="center";
    ctx.fillStyle="#fff";
    let honbun1_text="左右の矢印キーでプレイヤーを操作。";
    ctx.fillText(honbun1_text,canvas.width/2,100);
    ctx.drawImage(img_player,player_x,110);
    move_player();

    ctx.font="20px'Hiragino Kaku Gothuc ProN'";
    ctx.textBaseline="middle";
    ctx.textAlign="center";
    ctx.fillStyle="#fff";
    let honbun2_text="上から落ちてくる物を取って得点ゲット！(マイナスもあるよ)";
    ctx.fillText(honbun2_text,canvas.width/2,270);
    ctx.drawImage(img_blue,canvas.width/2-270,290);
    ctx.fillText("10点",canvas.width/2-225,395);
    ctx.drawImage(img_kuma,canvas.width/2-155,290);
    ctx.fillText("30点",canvas.width/2-110,395);
    ctx.drawImage(img_neko,canvas.width/2-48,290);
    ctx.fillText("40点",canvas.width/2-2,395);
    ctx.drawImage(img_obake,canvas.width/2+70,290);
    ctx.fillText("-30点",canvas.width/2+120,395);
    ctx.drawImage(img_garakuta,canvas.width/2+180,290);
    ctx.fillText("-50点",canvas.width/2+225,395);

    let back_text="Enterキーでタイトルへ戻る";
    ctx.fillText(back_text,canvas.width/2,canvas.height-65);
    let start_text="スペースキーでゲーム開始！";
    ctx.fillText(start_text,canvas.width/2,canvas.height-35);
    if(keys["Enter"]){
        game_mode=0;
        keys["Enter"] = false;
    }
     if(keys["Space"]){
        game_mode=1;
    }
}

//メインループ
function main_Loop(){
    if(game_mode==0){
        title();
    }
    if(game_mode==3){
        setumei();
    }
    if(game_mode==1){
    redraw();
    blue_drop();
    kuma_drop();
    garakuta_drop();
    neko_drop();
    obake_drop();
    move_player();
    countdown();

    if(hit_check(blue_x,blue_y,img_blue,player_x,player_y,img_player)){
        blue_hp=0;
        blue_x=Math.floor(Math.random()*610);
        blue_y=-60;
        blue_speed=1;
        score+=10;
        get.play();
    }
    if(hit_check(kuma_x,kuma_y,img_kuma,player_x,player_y,img_player)){
        kuma_hp=0;
        kuma_x=Math.floor(Math.random()*610);
        kuma_y=1;
        kuma_speed=1;
        score+=30;
        get.play();
    }
    if(hit_check(garakuta_x,garakuta_y,img_garakuta,player_x,player_y,img_player)){
        garakuta_hp=0;
        garakuta_x=Math.floor(Math.random()*610);
        garakuta_y=1;
        garakuta_speed=1;
        score+=-50;
        toru.play();
    }
    if(hit_check(neko_x,neko_y,img_kuma,player_x,player_y,img_player)){
        neko_hp=0;
        neko_x=Math.floor(Math.random()*610);
        neko_y=1;
        neko_speed=1;
        score+=40;
        get.play();
    }
    if(hit_check(obake_x,obake_y,img_obake,player_x,player_y,img_player)){
        obake_hp=0;
        obake_x=Math.floor(Math.random()*610);
        obake_y=1;
        obake_speed=1;
        score+=-30;
        toru.play();
    }
}

if(game_mode==2){
    result();
}

    //メインの処理をメインの中で繰り返す（無限ループ）
    window.requestAnimationFrame(main_Loop);
}

//indexの起動時に処理の準備をする
window.onload=function(){
    //canvasに画像を読み込む準備
    canvas=document.getElementById("screen");
    ctx=canvas.getContext("2d");

    //blueを読み込む準備
    img_blue=document.getElementById("blue");
    //blueの発生位置
    blue_x=Math.floor(Math.random()*610);
    blue_y=-60;
    blue_hp=1;

    img_kuma=document.getElementById("kuma");
    kuma_x=Math.floor(Math.random()*610);
    kuma_y=-60;
    kuma_hp=1;

    img_garakuta=document.getElementById("garakuta");
    garakuta_x=Math.floor(Math.random()*610);
    garakuta_y=-60;
    garakuta_hp=1;

    img_neko=document.getElementById("neko");
    neko_x=Math.floor(Math.random()*610);
    neko_y=-60;
    neko_hp=1;

    img_obake=document.getElementById("obake");
    obake_x=Math.floor(Math.random()*610);
    obake_y=-60;
    obake_hp=1;

    //playerを読み込む
    img_player=document.getElementById("player");
    //playerの初期位置
    player_x=canvas.width/2-img_player.width/2;
    player_y=canvas.height-img_player.height-30;

    main_Loop();
}