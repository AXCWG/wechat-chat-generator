import {Component, createEffect, createResource, createSignal, For, Match, Show, Switch} from 'solid-js';
import GroupBox from "./Elements";
import {FirstMessageTimestamp, IStuff, loadImage, Message, Person, Timestamp} from "./Types/Types";
import dPic from "./assets/default.jpg";
import batteryIcon from "./assets/battery.svg";
import wifiIcon from "./assets/wifi.svg";
import cellularIcon from "./assets/cellular.svg";
import backIcon from "./assets/back.svg";
import dotIcon from "./assets/dotdotdot.svg"

import speakIcon from "./assets/speak.svg";
import postIcon from "./assets/post.svg";
import moreIcon from "./assets/more.svg";

import bubble from "./assets/bubble.svg";
import bubbleRight from "./assets/bubble_right.svg";
import Enumerable from "linq";

const App: Component = () => {
    enum Tab {
        Text,
        Picture
    }

    interface IConfiguration {
        darkMode: boolean;
        currentTime: string;
        currentBattery: number;
        phoneModel: PhoneType;
        title: string;
    }

    enum PhoneType {
        iPhoneAir,
    }

    const [currentTab, setCurrentTab] = createSignal<Tab>(Tab.Text);
    const [people, setPeople] = createSignal<{
        personList: Person[], index: number
    }>({personList:[
        {name: "x~X", profilePic: dPic, self:false}, {name: "xie", profilePic: dPic, self:true}
    ], index: 0})

    createEffect(() => {
            console.log("Effect runs")
            let l = list();
            let c = config();
            people()
            if (ref.Canvas && ref.ContentCanvas) {
                switch (c.phoneModel) {
                    case PhoneType.iPhoneAir:
                        ref.Canvas.width = 1260;
                        ref.Canvas.height = 2736;
                        break;
                }
                ref.ContentCanvas.style.maxWidth = ref.Canvas.clientWidth + "px";
                ref.ContentCanvas.width = ref.Canvas.width;
                ref.ContentCanvas.height = 2000;

                let context = ref.Canvas.getContext("2d");

                if (context) {


                    context.fillStyle = "#111111"
                    context.fillRect(0, 0, ref.Canvas.width, ref.Canvas.height);
                    let contentCanvasContext = ref.ContentCanvas.getContext("2d");
                    if (contentCanvasContext) {


                        // draw first message
                        document.fonts.load("41px SFPro Regular,PingFang SC Regular").then(() => {
                            contentCanvasContext.fillStyle = "#595959"
                            contentCanvasContext.font = "41px SFPro Regular, PingFang SC Regular"
                            contentCanvasContext.textBaseline = "top"
                            console.log((l[0] as FirstMessageTimestamp).time);
                            const firstTimestampDimensions = [ref.ContentCanvas.width / 2 - contentCanvasContext.measureText((l[0] as FirstMessageTimestamp).time).width / 2, 56, contentCanvasContext.measureText((l[0] as FirstMessageTimestamp).time).width, contentCanvasContext.measureText((l[0] as FirstMessageTimestamp).time).actualBoundingBoxAscent + contentCanvasContext.measureText((l[0] as FirstMessageTimestamp).time).actualBoundingBoxDescent]
                            contentCanvasContext.fillText((l[0] as FirstMessageTimestamp).time, firstTimestampDimensions[0], firstTimestampDimensions[1])
                            context.drawImage(ref.ContentCanvas, 0, 320, ref.ContentCanvas.width, ref.ContentCanvas.height);

                            let firstMessage = firstTimestampDimensions[1] + firstTimestampDimensions[3] + 65;
                            const f = async () => {
                                for (let i = 1; i < l.length; i++) {
                                    if ("message" in l[i]) {
                                        let m = l[i] as Message

                                        const profIndependentFunc = m.sender.self ? async (url: string) => {
                                            const profilePicImage = await loadImage(url)
                                            const profilePicDimensions = [ref.ContentCanvas.width - 123 - 32, firstMessage, 123, 123];
                                            contentCanvasContext.save()
                                            let region = new Path2D()
                                            region.roundRect(profilePicDimensions[0], profilePicDimensions[1], profilePicDimensions[2], profilePicDimensions[3], 10.843);
                                            contentCanvasContext.clip(region);
                                            contentCanvasContext.drawImage(profilePicImage, profilePicDimensions[0], profilePicDimensions[1], profilePicDimensions[2], profilePicDimensions[3]);
                                            contentCanvasContext.restore()
                                            context.drawImage(ref.ContentCanvas, 0, 320, ref.ContentCanvas.width, ref.ContentCanvas.height);
                                            let bubbleImage = await loadImage(bubbleRight)

                                            const bubbleImageDimensions = [profilePicDimensions[0] - 22 - bubbleImage.width, profilePicDimensions[1], (profilePicDimensions[3] / bubbleImage.height) * bubbleImage.width, profilePicDimensions[3]]
                                            contentCanvasContext.drawImage(bubbleImage, bubbleImageDimensions[0], bubbleImageDimensions[1], bubbleImageDimensions[2], bubbleImageDimensions[3]);
                                            contentCanvasContext.beginPath()
                                            await document.fonts.load("52px SFPro Regular, PingFang SC Medium")
                                            contentCanvasContext.font = "52px SFPro Regular, PingFang SC Medium";
                                            const bubbleDimensionX = bubbleImageDimensions[0] - 42 - 42 - contentCanvasContext.measureText(m.message).width;
                                            contentCanvasContext.roundRect(bubbleDimensionX, bubbleImageDimensions[1], 42 + 42 + contentCanvasContext.measureText(m.message).width, bubbleImageDimensions[3], 10.843)
                                            contentCanvasContext.fillStyle = "#28b561"
                                            contentCanvasContext.fill()
                                            contentCanvasContext.fillStyle = "#04120a"
                                            contentCanvasContext.fillText(m.message, bubbleDimensionX + 40, bubbleImageDimensions[1] + 40)
                                            contentCanvasContext.closePath()
                                            context.drawImage(ref.ContentCanvas, 0, 320, ref.ContentCanvas.width, ref.ContentCanvas.height);
                                            firstMessage += bubbleImageDimensions[3] + 51;
                                        } : async (url: string) => {
                                            const profilePicImage = await loadImage(url);
                                            const profilePicDimensions = [32, firstMessage, 123, 123]
                                            contentCanvasContext.save()
                                            let region = new Path2D()
                                            region.roundRect(profilePicDimensions[0], profilePicDimensions[1], profilePicDimensions[2], profilePicDimensions[3], 10.843);
                                            contentCanvasContext.clip(region);
                                            contentCanvasContext.drawImage(profilePicImage, profilePicDimensions[0], profilePicDimensions[1], profilePicDimensions[2], profilePicDimensions[3]);
                                            contentCanvasContext.restore()
                                            context.drawImage(ref.ContentCanvas, 0, 320, ref.ContentCanvas.width, ref.ContentCanvas.height);
                                            const getBubbleLeftImage = (rgb: string) => {
                                                let bubbleImage = document.createElement("canvas")
                                                bubbleImage.width = 10*5;
                                                bubbleImage.height = 65*5;
                                                const ctx = bubbleImage.getContext('2d');
                                                if (ctx) {
                                                    ctx.scale(5,5)
                                                    // #g1
                                                    ctx.save();
                                                    ctx.transform(1.000000, 0.000000, 0.000000, 1.000000, -709.811000, -754.104000);

    // #rect1
                                                    ctx.save();
                                                    ctx.beginPath();
                                                    ctx.transform(-1.000000, 0.000000, -0.000000, -1.000000, 1430.040000, 1574.070000);
                                                    ctx.globalAlpha = 1.0;
                                                    ctx.fillStyle = rgb;
                                                    ctx.lineWidth = 0.100000;
                                                    ctx.moveTo(709.810550, 819.968750);
                                                    ctx.lineTo(709.810550, 801.075050);
                                                    ctx.bezierCurveTo(709.810547, 798.618695, 710.834235, 796.273463, 712.635440, 794.603330);
                                                    ctx.lineTo(719.475560, 788.260970);
                                                    ctx.bezierCurveTo(719.957997, 787.813651, 720.230853, 787.184599, 720.227812, 786.526701);
                                                    ctx.bezierCurveTo(720.224771, 785.868803, 719.946111, 785.242300, 719.459560, 784.799460);
                                                    ctx.lineTo(712.096680, 778.098220);
                                                    ctx.bezierCurveTo(710.640583, 776.772975, 709.810602, 774.895311, 709.810600, 772.926430);
                                                    ctx.lineTo(709.810600, 754.103520);
                                                    ctx.closePath();
                                                    ctx.fill();
                                                    ctx.restore();
                                                    ctx.restore();
                                                    return bubbleImage;
                                                } else {
                                                    throw new Error();
                                                }
                                            }
                                            const bubbleLeftImage = getBubbleLeftImage('rgb(44, 44, 44)')
                                            console.log(bubbleLeftImage.width);
                                            const bubbleImageDimensions = [profilePicDimensions[0]+profilePicDimensions[2] + 22 , profilePicDimensions[1], (profilePicDimensions[3] / bubbleLeftImage.height) * bubbleLeftImage.width, profilePicDimensions[3]]
                                            contentCanvasContext.drawImage(bubbleLeftImage, bubbleImageDimensions[0], bubbleImageDimensions[1], bubbleImageDimensions[2], bubbleImageDimensions[3]);

                                            contentCanvasContext.beginPath()
                                            await document.fonts.load("52px SFPro Regular, PingFang SC Medium")
                                            contentCanvasContext.font = "52px SFPro Regular, PingFang SC Medium";
                                            contentCanvasContext.roundRect(bubbleImageDimensions[0] + bubbleImageDimensions[2], bubbleImageDimensions[1], 42 + 42 + contentCanvasContext.measureText(m.message).width, bubbleImageDimensions[3]*2, 10.843)
                                            contentCanvasContext.fillStyle = 'rgb(44, 44, 44)'
                                            contentCanvasContext.fill()
                                            contentCanvasContext.fillStyle = "#d5d5d5"
                                            contentCanvasContext.fillText(m.message, bubbleImageDimensions[0] + bubbleImageDimensions[2] + 40, bubbleImageDimensions[1] + 40)
                                            contentCanvasContext.closePath()

                                            context.drawImage(ref.ContentCanvas,0,320,ref.ContentCanvas.width,ref.ContentCanvas.height);

                                            firstMessage += bubbleImageDimensions[3] + 51;

                                        }
                                        if (m.sender.profilePic instanceof Blob) {
                                            const url = URL.createObjectURL(m.sender.profilePic);
                                            await profIndependentFunc(url)
                                            URL.revokeObjectURL(url);
                                        } else {
                                            await profIndependentFunc(m.sender.profilePic)
                                        }


                                    }

                                }
                            }
                            f().then(() => {
                            });
                        })
                    }
                    // Right side status bar

                    const batteryIconImage = new Image();
                    batteryIconImage.src = batteryIcon;
                    batteryIconImage.onload = () => {
                        let batteryDimensions = [ref.Canvas!.width - ((batteryIconImage.width) * 1.5 + 103), 94, batteryIconImage.width * 1.5, batteryIconImage.height * 1.5]
                        context.filter = "invert(100%)";
                        context.drawImage(batteryIconImage, batteryDimensions[0], batteryDimensions[1], batteryDimensions[2], batteryDimensions[3]);
                        context.filter = "none";


                        const wifiIconImage = new Image();
                        wifiIconImage.src = wifiIcon;
                        wifiIconImage.onload = () => {
                            let wifiDimensions = [batteryDimensions[0] - (wifiIconImage.width * 1.5 + 22), 94, wifiIconImage.width * 1.5, wifiIconImage.height * 1.5]
                            context.filter = "invert(100%)";
                            context.drawImage(wifiIconImage, wifiDimensions[0], wifiDimensions[1], wifiDimensions[2], wifiDimensions[3]);
                            context.filter = "none";

                            const cellularIconImage = new Image();
                            cellularIconImage.src = cellularIcon;
                            cellularIconImage.onload = () => {
                                context.filter = "invert(100%)";
                                context.drawImage(cellularIconImage, wifiDimensions[0] - (cellularIconImage.width * 1.5 + 22), 94, cellularIconImage.width * 1.5, cellularIconImage.height * 1.5);
                                context.filter = "none";

                            }

                        }

                    }

                    // Left side status bar
                    document.fonts.load("56px SFPro").then(() => {
                        context.fillStyle = "#FFFFFF"
                        context.font = "56px SFPro"
                        context.textBaseline = "top"
                        context.fillText(c.currentTime, 168, 91)
                    })
                    const upperTitle = 187;
                    const lowerTitle = 318;


                    document.fonts.load("41px SFPro Medium").then(() => {
                        // IF Dark mode: 46
                        // IF Light mode: 255-46
                        // How genius I am.
                        context.beginPath()
                        context.fillStyle = "rgb(46,46,46)"
                        context.arc(96 + 36, upperTitle + 29 + 36, 36, 0, 2 * Math.PI);
                        context.fill();

                        context.fillStyle = "#d5d5d5"
                        context.font = "41px SFPro Medium"
                        context.textBaseline = "top"
                        context.fillText("8", 96 + 36 - context.measureText("8").width / 2, upperTitle + 29 + 18);
                    })

                    const backIconImage = new Image();
                    backIconImage.src = backIcon;
                    backIconImage.onload = () => {
                        context.filter = "invert(100%)";
                        context.drawImage(backIconImage, 51, upperTitle + 40, backIconImage.width * 1.5, backIconImage.height * 1.5);
                        context.filter = "none";
                    }

                    document.fonts.load("50px SFPro, PingFang SC").then(() => {
                        context.fillStyle = "#cfcfcf"
                        context.font = "50px SFPro, PingFang SC"
                        context.textBaseline = "middle"

                        context.fillText(c.title, ref.Canvas!.width / 2 - context.measureText(c.title).width / 2, upperTitle + (lowerTitle - upperTitle) / 2)
                    })
                    const dotIconImage = new Image();
                    dotIconImage.src = dotIcon;
                    dotIconImage.onload = () => {
                        context.filter = "invert(100%)";
                        context.drawImage(dotIconImage, ref.Canvas!.width - dotIconImage.width * 1.5 - 57, upperTitle + (lowerTitle - upperTitle) / 2 - (dotIconImage.height * 1.5 / 2), dotIconImage.width * 1.5, dotIconImage.height * 1.5)
                        context.filter = "none";
                    }

                    context.fillStyle = "#2d2d2d"
                    context.fillRect(0, lowerTitle, ref.Canvas.width, 1);

                    // Chin and text bar

                    const chinUpper = ref.Canvas.height - 270;


                    context.fillStyle = "#1c1c1c"
                    context.fillRect(0, ref.Canvas.height - 269, ref.Canvas.width, 269);
                    context.fillStyle = "#343434"
                    context.fillRect(0, ref.Canvas.height - 270, ref.Canvas.width, 1)

                    const speakIconImage = new Image();
                    speakIconImage.src = speakIcon;
                    speakIconImage.onload = () => {
                        const speakDimensions = [32, chinUpper + 44, speakIconImage.width * 1.5, speakIconImage.height * 1.5]
                        context.filter = "invert(100%)";
                        context.drawImage(speakIconImage, speakDimensions[0], speakDimensions[1], speakDimensions[2], speakDimensions[3]);
                        context.filter = "none";


                        const moreIconImage = new Image();
                        moreIconImage.src = moreIcon;
                        moreIconImage.onload = () => {
                            const moreDimensions = [ref.Canvas!.width - speakIconImage.width * 1.5 - 32, chinUpper + 44, speakIconImage.width * 1.5, speakIconImage.height * 1.5]
                            context.filter = "invert(100%)";
                            context.drawImage(moreIconImage, ref.Canvas!.width - speakIconImage.width * 1.5 - 32, chinUpper + 44, speakIconImage.width * 1.5, speakIconImage.height * 1.5)
                            context.filter = "none";
                            const postIconImage = new Image();
                            postIconImage.src = postIcon;
                            postIconImage.onload = () => {
                                const postDimensions = [moreDimensions[0] - postIconImage.width * 1.5 - 40, chinUpper + 44, speakIconImage.width * 1.5, speakIconImage.height * 1.5]
                                context.filter = "invert(100%)";
                                context.drawImage(postIconImage, postDimensions[0], postDimensions[1], postDimensions[2], postDimensions[3]);
                                context.filter = "none";

                                context.beginPath()
                                context.fillStyle = "#2c2c2c"
                                context.roundRect(144, chinUpper + 24, ref.Canvas!.width - 144 - 32 - 40 - 32 - moreDimensions[3] - postDimensions[3], 120, 10.843);
                                context.fill()
                            }
                        }
                    }


                }
            }
    })


    const [list, setList] = createSignal<IStuff[]>([
        {first:true,time: "2022年11月13日 16:57"} as Timestamp, {
            message: "QQ号多少",
            sender: people().personList.find((p)=>p.name === "xie")
        } as Message, {
            message: "3095864740",
            sender: people().personList.find(p=>p.name==="x~X")
        } as Message,

    ]);


    /*
    TODO More phone models, meaning I have to specify different gaps and margins and paddings and stuff.
        Should be quite similar though.
    */
    const [config, setConfig] = createSignal<IConfiguration>({
        darkMode: false,
        // HHmm
        currentTime: "23:00",
        currentBattery: 100,
        phoneModel: PhoneType.iPhoneAir,
        title: "x~X"
    })
    const ref: {
        Text: HTMLInputElement | undefined,
        Picture: HTMLInputElement | undefined,
        Canvas: HTMLCanvasElement | undefined,
        ContentCanvas: HTMLCanvasElement,
        IsSelf: HTMLInputElement | undefined,
        FileUpload: HTMLInputElement| undefined
    } = {
        Text: undefined,
        Picture: undefined,
        Canvas: undefined,
        ContentCanvas: document.createElement("canvas"),
        IsSelf: undefined,
        FileUpload: undefined
    };

    return (
        <>
            <div class="navbar bg-base-100 shadow-sm">
                <a class="btn btn-ghost text-xl">微信聊天记录生成器</a>
            </div>
            <div class={"sm:grid block grid-cols-5 sm:grid-cols-7"}>
                <div class={"col-span-3 sm:col-span-5"}>
                    <div class={""}>
                        <GroupBox header={"配置"}>
                            <div class={"flex flex-col gap-2"}>
                                <label for={"system-time"}>显示时间</label>
                                <input value={config().currentTime} class={"input"} id={"system-time"} onInput={(e) => {
                                    setConfig({
                                        ...config(),
                                        currentTime: e.currentTarget.value
                                    })
                                }}/>
                                <label for={"title"}>
                                    标题（对话者）
                                </label>
                                <input value={config().title} id={"title"} class={"input"} onInput={(e) => {
                                    setConfig({
                                        ...config(),
                                        title: e.target.value
                                    })
                                }}/>
                            </div>
                        </GroupBox>
                        <GroupBox header={"对话"}>

                            <div class={"flex flex-col gap-2"}>
                                <div class={"flex gap-2"}>
                                    <div class={"flex gap-1"}>
                                        <input onclick={() => {
                                            setCurrentTab(Tab.Text)
                                        }} type={"radio"} name={"mode-selection"} id={"text-mode"} checked/>
                                        <label for={"text-mode"}>文字</label>
                                    </div>
                                    <div class={"flex gap-1"}>
                                        <input onclick={() => {
                                            setCurrentTab(Tab.Picture)
                                        }} type={"radio"} name={"mode-selection"} id={"picture-mode"}/>
                                        <label for={"picture-mode"}>图片</label>
                                    </div>

                                </div>
                                <label for={"content"}>内容</label>
                                <Switch>
                                    <Match when={currentTab() == Tab.Text}>
                                        <>
                                            <input id={"content"} class={"input"} type={"text"} ref={ref.Text}
                                                   value={"你好"}/>
                                        </>
                                    </Match>
                                    <Match when={currentTab() == Tab.Picture}>
                                        <>
                                            <input id={"content"} class={"file-input"} type={"file"} ref={ref.Picture}/>
                                        </>
                                    </Match>
                                </Switch>
                                <ul class="list bg-base-100 rounded-box shadow-md">

                                    <li class="p-4 pb-2 text-xs opacity-60 tracking-wide">人物</li>
                                    <For each={people().personList}>
                                        {
                                            (person, index) =>
                                                <li class="list-row " classList={{["bg-base-300"]: index() === people().index}} onDblClick={()=>{
                                                    setPeople({
                                                        ...people(), index: index()
                                                    })
                                                }}>
                                                    <div><img class="w-10 rounded-box" src={person.profilePic instanceof Blob ? URL.createObjectURL(person.profilePic) : person.profilePic}/></div>
                                                    <div>
                                                        <input class={"input input-sm"} onInput={(e)=>{
                                                            const p = people().personList;
                                                            p[index()].name = e.target.value
                                                            setPeople({
                                                                ...people(), personList: p
                                                            })
                                                        }} value={person.name}/>
                                                    </div>
                                                    <input class={"hidden"} type={"file"} ref={ref.FileUpload}/>
                                                    <button class={"btn btn-sm btn-ghost "} onclick={()=>{
                                                        if(!ref.FileUpload){
                                                            return
                                                        }
                                                        let clickAndWaitForFile = new Promise((res: (arg0: Event)=>void, rej)=>{
                                                            ref.FileUpload!.onchange = (e)=>res(e)
                                                            ref.FileUpload!.click();
                                                        })
                                                        clickAndWaitForFile.then((e)=>{
                                                            const file = (e.target as HTMLInputElement).files?.[0];
                                                            if(!file){
                                                                return;
                                                            }
                                                            const p = {...people().personList[people().index], profilePic: file} as Person;
                                                            const pL = [...people().personList];
                                                            pL[index()] = p;
                                                            setPeople({
                                                                ...people(), personList: pL
                                                            })
                                                            let people1 = people();
                                                            for (let i = 0; i < people1.personList.length; i++){
                                                                let person = people1.personList[i];
                                                                for (let i1 = 0; i1 < list().length; i1++){
                                                                    let iStuff = list()[i1] as Message; // Not really.
                                                                    if(iStuff.sender && iStuff.sender.name === person.name){
                                                                        const l = [...list()] as Message[]
                                                                        l[i1].sender = person;
                                                                        setList(l)
                                                                    }
                                                                }
                                                            }
                                                        })

                                                    }}>更改头像</button>
                                                    <button class={"btn btn-sm btn-warning"} onclick={()=>{
                                                        const pL = people().personList
                                                        const name = pL[index()].name
                                                        pL.splice(index(), 1);
                                                        const l =[...list()] as Message[]
                                                        for (let i = 0; i < l.length; i++){
                                                            let message = l[i];
                                                            if(message.sender && message.sender.name === name) {
                                                                l.splice(i,1);
                                                                i--;
                                                            }
                                                        }
                                                        console.log(l)
                                                        setList(l)
                                                        setPeople({
                                                            ...people(), personList: pL
                                                        })


                                                    }}>删除</button>
                                                    <input type={"checkbox"} onInput={(e)=>{
                                                        const p = people().personList;
                                                        p[index()].self = e.target.checked;
                                                        setPeople({
                                                            ...people(), personList: p
                                                        });
                                                    }} checked={person.self}/>
                                                    <label class={"label"}>我</label>
                                                </li>

                                        }
                                    </For>
                                    <li class="list-row "  on:click={()=>{
                                        setPeople({
                                            ...people(),
                                            personList: [...people().personList, {name: "", profilePic: dPic, self: false}]
                                        })
                                    }}>
                                        <div>
                                            <button class={"btn btn-primary btn-block"}>添加人物</button>

                                        </div>

                                    </li>


                                </ul>
                                <ul class="list bg-base-100 rounded-box shadow-md">

                                    <li class="p-4 pb-2 text-xs opacity-60 tracking-wide">聊天记录</li>
                                    <For each={list()}>
                                        {(l, index) => {
                                            return <Show when={(l as Message).message}>
                                            <li class="list-row " >
                                                <div class={"list-col-grow"}>{(l as Message).message}</div>
                                                <button class={"btn btn-error"} onclick={()=>{
                                                    const l = [...list()] as Message[];
                                                    l.splice(index(), 1)
                                                    setList(l)
                                                }}>删除</button>
                                            </li>
                                            </Show>
                                        }}
                                    </For>
                                </ul>
                                <button class={"btn btn-primary btn-block"} onclick={() => {
                                    console.log(ref.Text!.value)
                                    console.log(ref.IsSelf?.value)
                                    setList([...list(), {
                                        message: ref.Text!.value, sender: people().personList[people().index]
                                    } as Message])
                                }}>添加聊天记录
                                </button>
                            </div>
                        </GroupBox>
                        <button class={"btn btn-primary m-3 "} style={{"font-family": "SFPro"}} onClick={() => {
                            if (ref.Canvas) {
                                ref.Canvas.toBlob((blob) => {
                                    if (blob) {
                                        let url = URL.createObjectURL(blob);
                                        let link = document.createElement("a");
                                        link.href = url;
                                        link.download = "preview.png";
                                        link.click();
                                    }
                                })
                            }
                        }}>Download
                        </button>

                    </div>

                </div>
                <div class={"col-span-2 "}>
                    <canvas ref={ref.Canvas} style={{"max-height": "90vh", "image-rendering": "smooth"}}></canvas>
                </div>
            </div>

        </>
    );
};

export default App;
