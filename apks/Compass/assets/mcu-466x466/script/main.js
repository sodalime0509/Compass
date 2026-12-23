require('js_asset.js');

var compass = {
    name: 'compass',

    onDestory: function(event) {
        FontId = null;
        StringId = null;
        PicId = null;
        return 0;
    },

    onEvent: function(event) {
        switch(event)
        {
            case WindowEvent.winTop:
            case WindowEvent.winResume:
            case WindowEvent.winReenter:
            case WindowEvent.winAnimationDone:
            case WindowEvent.minTimeout:
            case WindowEvent.secTimeout:
            case WindowEvent.winRepaint:
            case WindowEvent.timeChange:
                this.draw();
            break;
        }
        return 0;
    },

    drawtime: function()
    {
        var angle;

        //设置时针
        if(WatchfaceUpdata.hour & this.wfInfo.updataFlag)
        {
            angle = ((this.wfInfo.hour * 3600) / 12) << 0;
            angle = -angle;
            this.Pichour.setAngle(angle);
        }
        //设置分针
        if(WatchfaceUpdata.min & this.wfInfo.updataFlag)
        {
            angle = this.wfInfo.min * 60;
            angle = -angle;
            this.Picminute.setAngle(angle);
        }
    },

    drawData: function()
    {
        //更新心率
        if (WatchfaceUpdata.heart & this.wfInfo.updataFlag)
        {
            var heart = this.wfInfo.heart;
            if (heart < 40) {
                this.labelHeart.print("--");
            } else {
                this.labelHeart.print("%d", heart);
            }
        }

        //更新步数
        if (WatchfaceUpdata.step & this.wfInfo.updataFlag)
        {
            this.labelStep.print("%d", this.wfInfo.steps);
        }
    },

    draw: function()
    {
        this.drawtime();
        this.drawData();
    },

    init: function(par)
    {
        //获得表盘参数信息
        this.wfInfo = Watchface();
        //显示背景
        this.Picbg = Image(par, PicId.Picic_watchface_bg, 0, 0);
        //显示时分指针
        this.Pichour = Image(par, PicId.Picic_hand_hour, 0, 0);
        this.Pichour.setPivot(233, 233);
        this.Picminute = Image(par, PicId.Picic_hand_minute, 0, 0);
        this.Picminute.setPivot(233, 233);
        //显示步数
        this.labelStep = Label(par, StringId.Stringnumber, 1, 193, 466, 34);
        this.labelStep.setColor(0xFF, 0xFF, 0xFF);
        this.labelStep.setFont(FontId.Fontdata);
        this.labelStep.textAlign = TextAlign.center;
        //显示心率
        this.labelHeart = Label(par, StringId.Stringnumber, 1, 263, 466, 34);
        this.labelHeart.setColor(0xFF, 0xFF, 0xFF);
        this.labelHeart.setFont(FontId.Fontdata);
        this.labelHeart.textAlign = TextAlign.center;

        EditWidget(par, 1, 0,   14,   180, 450);
        EditWidget(par, 2, 286, 14,   180, 450);

        //设置显示
        this.draw();
    },

    onCreate: function(par, hor_res, ver_res) {
        print('onCreate: ');
        this.hor_max = hor_res;
        this.ver_max = ver_res;
        var fixedPage = View(par, 0, 0, hor_res, ver_res);
        var pageStyle = {
            'main:default': {
                'bg-color': 0x000000,
                'border-side': 0x00,
                'radius': 0,
                'pad-all': 0,
            }
        };
        fixedPage.setLocalStyle(pageStyle);
        this.par = fixedPage;
        this.init(fixedPage);

        return fixedPage;
    }
}

!subwm.registerSubWindow(compass);
compass = null;