window.__MP__ = { modules: {}, wxml: {"components/episode-card/episode-card": "<view class=\"card\" bindtap=\"onOpen\">\n  <view class=\"cover\" style=\"background:{{item.color.hex}}\">\n    <image wx:if=\"{{item.cover}}\" class=\"img\" src=\"{{item.cover}}\" mode=\"aspectFill\" lazy-load />\n    <view class=\"badge\" style=\"background:{{item.color.hex}}\">第{{item.no}}{{item.unit || '集'}}{{item.color.zh ? ' · ' + item.color.zh : ''}}</view>\n    <view class=\"heart {{item.fav ? 'on' : ''}}\" catchtap=\"onFav\">{{item.fav ? '♥' : '♡'}}</view>\n  </view>\n  <view class=\"zh\">{{item.title.zh}}</view>\n  <view class=\"en\">{{item.title.en}}</view>\n</view>\n", "custom-tab-bar/index": "<view class=\"bar\">\n  <view wx:for=\"{{list}}\" wx:key=\"path\" class=\"item {{selected === index ? 'on' : ''}}\" data-i=\"{{index}}\" bindtap=\"go\">\n    <text class=\"icon\">{{item.icon}}</text>\n    <text>{{item.text}}</text>\n  </view>\n</view>\n", "pages/favs/favs": "<view class=\"grid\">\n  <episode-card wx:for=\"{{list}}\" wx:key=\"id\" item=\"{{item}}\" bind:fav=\"onFav\" />\n</view>\n<view wx:if=\"{{!list.length}}\" class=\"empty\">\n  <view>还没有收藏的儿歌</view>\n  <view>在儿歌封面上点 ♡，就会出现在这里</view>\n</view>\n", "pages/game-find/game-find": "<view wx:if=\"{{empty}}\" class=\"empty\">题目还不够，多{{see}}几集儿歌再来玩吧～</view>\n<view wx:else class=\"wrap\">\n  <view class=\"dots\"><view wx:for=\"{{dots}}\" wx:key=\"index\" class=\"d {{item ? 'on' : ''}}\"></view></view>\n\n  <view class=\"ask\" style=\"background:{{q.hex}}\">\n    <image class=\"mimi\" src=\"/images/mimi.jpg\" mode=\"aspectFill\" />\n    <view class=\"ask-text\">\n      <view class=\"ask-en en\">Find {{q.en}}!</view>\n      <view class=\"ask-zh\">哪个是{{q.zh}}的？</view>\n    </view>\n    <view class=\"speak\" bindtap=\"say\">🔊</view>\n  </view>\n\n  <view class=\"opts\">\n    <view wx:for=\"{{options}}\" wx:key=\"en\" class=\"opt {{picked === index ? 'right' : ''}} {{picked !== -1 && picked !== index ? 'dim' : ''}} {{shake === index ? 'shake' : ''}}\"\n          style=\"{{picked === index ? 'border-color:' + q.hex : ''}}\" data-i=\"{{index}}\" bindtap=\"pick\">\n      <image class=\"opt-img\" src=\"{{item.img}}\" mode=\"aspectFill\" />\n      <view wx:if=\"{{picked === index}}\" class=\"yes\">\n        <view class=\"yes-star\">★</view>\n        <view class=\"yes-en en\">Yes! {{item.en}}!</view>\n        <view class=\"yes-zh\">{{q.zh}}的{{item.zh}}</view>\n      </view>\n    </view>\n  </view>\n\n  <view class=\"foot\"><view wx:if=\"{{picked !== -1}}\" class=\"btn btn-dark next-btn\" bindtap=\"goOn\">{{round >= total ? '看看成绩' : '下一题 →'}}</view></view>\n</view>\n\n<view wx:if=\"{{finished}}\" class=\"mask\">\n  <view class=\"sheet\">\n    <view class=\"big-stars\">★ ★ {{score >= total ? '★' : '☆'}}</view>\n    <view class=\"win-title en\">Well done!</view>\n    <view class=\"win-sub\">{{total}} 题全部找到啦</view>\n    <view class=\"row2\">\n      <view class=\"btn btn-dark grow\" bindtap=\"again\">再玩一次</view>\n      <view class=\"btn btn-line grow\" bindtap=\"back\">回到游戏</view>\n    </view>\n  </view>\n</view>\n", "pages/game-match/game-match": "<view wx:if=\"{{empty}}\" class=\"empty\">这个系列还没有颜色小游戏，可以先去{{audioOnly ? '听歌' : '看视频'}}，或换一个系列。</view>\n<view wx:else class=\"wrap\">\n  <view class=\"talk\">\n    <image class=\"mimi\" src=\"/images/mimi.jpg\" mode=\"aspectFill\" />\n    <view class=\"bubble\">\n      <view class=\"b-en en\">{{hintEn}}</view>\n      <view class=\"b-zh\">{{hintZh}}</view>\n    </view>\n    <view class=\"progress en\">{{doneCount}} / {{items.length}}</view>\n  </view>\n\n  <view class=\"cards\">\n    <block wx:for=\"{{items}}\" wx:key=\"en\">\n      <view wx:if=\"{{!item.done}}\" class=\"pic {{sel === index ? 'on' : ''}}\" data-i=\"{{index}}\" bindtap=\"pick\">\n        <image class=\"pic-img\" src=\"{{item.img}}\" mode=\"aspectFill\" />\n      </view>\n    </block>\n    <view wx:if=\"{{doneCount === items.length}}\" class=\"all-done\">全部放好啦！</view>\n  </view>\n\n  <view class=\"pots\">\n    <view wx:for=\"{{pots}}\" wx:key=\"en\" class=\"pot {{shake === item.en ? 'shake' : ''}}\" style=\"background:{{item.hex}}\" data-i=\"{{index}}\" bindtap=\"drop\">\n      <view class=\"inside\">\n        <image wx:for=\"{{item.inside}}\" wx:for-item=\"src\" wx:key=\"*this\" class=\"in-img\" src=\"{{src}}\" mode=\"aspectFill\" />\n      </view>\n      <view class=\"pot-en en\">{{item.en}}</view>\n      <view class=\"pot-zh\">{{item.zh}}</view>\n    </view>\n  </view>\n</view>\n\n<view wx:if=\"{{won}}\" class=\"mask\">\n  <view class=\"sheet\">\n    <view class=\"big-stars\">★ ★ ★</view>\n    <image class=\"win-mimi\" src=\"/images/mimi.jpg\" mode=\"aspectFill\" />\n    <view class=\"win-title en\">Great job!</view>\n    <view class=\"win-sub\">全部配对成功，得到 3 颗星</view>\n    <view class=\"row2\">\n      <view class=\"btn btn-dark grow\" bindtap=\"again\">再玩一次</view>\n      <view class=\"btn btn-line grow\" bindtap=\"back\">回到游戏</view>\n    </view>\n  </view>\n</view>\n", "pages/game-spell/game-spell": "<view wx:if=\"{{empty}}\" class=\"empty\">还没有可以拼的单词</view>\n<view wx:else class=\"wrap\" style=\"--c:{{word.hex}}\">\n  <view class=\"left\">\n    <view class=\"pic\"><image class=\"pic-img\" src=\"{{img}}\" mode=\"aspectFill\" /></view>\n    <view class=\"say-row\">\n      <view class=\"speak\" bindtap=\"say\">🔊</view>\n      <view>\n        <view class=\"zh\">{{word.zh}}</view>\n        <view class=\"lyric en\">{{word.lyric}}</view>\n      </view>\n      <view class=\"progress en\">{{idx + 1}} / {{total}}</view>\n    </view>\n  </view>\n\n  <view class=\"right\">\n    <view class=\"slots\">\n      <view wx:for=\"{{slots}}\" wx:key=\"index\" class=\"slot en {{item ? 'filled' : (index === filled ? 'cur' : '')}}\">{{item}}</view>\n    </view>\n\n    <view wx:if=\"{{solved}}\" class=\"win\">\n      <view class=\"win-line\"><text class=\"star\">★</text><text class=\"cheer en\">Great! {{word.w}}!</text></view>\n      <view class=\"btn btn-dark next-btn\" bindtap=\"next\">{{idx + 1 >= total ? '完成' : '下一个 →'}}</view>\n    </view>\n    <block wx:else>\n      <view class=\"tiles\">\n        <view wx:for=\"{{tiles}}\" wx:key=\"index\" class=\"tile en {{item.used ? 'used' : ''}} {{wrong === index ? 'shake' : ''}}\" data-i=\"{{index}}\" bindtap=\"tap\">{{item.ch}}</view>\n      </view>\n      <view class=\"hint\">{{hint}}</view>\n    </block>\n  </view>\n</view>\n\n<view wx:if=\"{{finished}}\" class=\"mask\">\n  <view class=\"sheet\">\n    <view class=\"big-stars\">★ ★ ★</view>\n    <view class=\"win-title en\">You can spell!</view>\n    <view class=\"win-sub\">{{total}} 个单词全部拼对啦</view>\n    <view class=\"row2\">\n      <view class=\"btn btn-dark grow\" bindtap=\"again\">再玩一次</view>\n      <view class=\"btn btn-line grow\" bindtap=\"back\">回到游戏</view>\n    </view>\n  </view>\n</view>\n", "pages/games/games": "<view class=\"head\">\n  <image class=\"avatar\" src=\"/images/mimi.jpg\" mode=\"aspectFill\" />\n  <view class=\"bubble\">\n    <view class=\"b-en en\">Let's play with colors!</view>\n    <view class=\"b-zh\">一起来玩颜色游戏吧！</view>\n  </view>\n  <view class=\"stars\">★ 已得 {{stars}} 颗星</view>\n</view>\n\n<scroll-view wx:if=\"{{seriesList.length > 1}}\" class=\"series\" scroll-x enhanced show-scrollbar=\"{{false}}\">\n  <view wx:for=\"{{seriesList}}\" wx:key=\"id\" class=\"s-card {{seriesId === item.id ? 'on' : ''}} {{item.status === 'soon' ? 'soon' : ''}}\" style=\"border-color:{{item.hex}}\" data-id=\"{{item.id}}\" data-status=\"{{item.status}}\" bindtap=\"onSeries\">\n    <view class=\"s-top\"><text class=\"dot\" style=\"background:{{item.hex}}\"></text><text class=\"s-host\">{{item.host}}</text><text wx:if=\"{{item.status === 'soon'}}\" class=\"s-soon\">即将上线</text></view>\n    <view class=\"s-title\">{{item.title}}</view>\n  </view>\n</scroll-view>\n\n<view wx:if=\"{{!empty && colors.length}}\" class=\"learned\">\n  <text class=\"l-label\">已学会的颜色</text>\n  <view wx:for=\"{{colors}}\" wx:key=\"en\" class=\"l-dot\" style=\"background:{{item.hex}}\"></view>\n</view>\n\n<view wx:if=\"{{!empty}}\" class=\"cards\">\n  <view class=\"game\" style=\"border-color:#E8352E\" data-p=\"game-match\" bindtap=\"go\">\n    <view class=\"g-art\"><view class=\"pot\" style=\"background:#E8352E\"></view><view class=\"pot\" style=\"background:#E0A800\"></view><view class=\"pot\" style=\"background:#2F7DE1\"></view></view>\n    <view class=\"g-text\"><view class=\"g-zh\">配一配</view><view class=\"g-en en\" style=\"color:#C42A23\">Color Match</view><view class=\"g-sub\">把图片放进同颜色的颜料桶</view></view>\n    <view class=\"g-go\">▶</view>\n  </view>\n  <view class=\"game\" style=\"border-color:#E0A800\" data-p=\"game-find\" bindtap=\"go\">\n    <view class=\"g-art\"><view class=\"find\">?</view></view>\n    <view class=\"g-text\"><view class=\"g-zh\">找一找</view><view class=\"g-en en\" style=\"color:#8A6200\">Find the Color</view><view class=\"g-sub\">听 Mimi 说颜色，点出对的那张</view></view>\n    <view class=\"g-go\">▶</view>\n  </view>\n  <view class=\"game\" style=\"border-color:#2F7DE1\" data-p=\"game-spell\" bindtap=\"go\">\n    <view class=\"g-art\"><view class=\"tile en\">s</view><view class=\"tile en\">u</view><view class=\"tile empty-t\"></view></view>\n    <view class=\"g-text\"><view class=\"g-zh\">拼一拼</view><view class=\"g-en en\" style=\"color:#1F5FAF\">Spell it</view><view class=\"g-sub\">看图听歌，点字母拼出单词</view></view>\n    <view class=\"g-go\">▶</view>\n  </view>\n</view>\n<view wx:if=\"{{empty}}\" class=\"empty\">这个系列还没有颜色小游戏，可以先去{{audioOnly ? '听歌' : '看视频'}}，或换一个系列。</view>\n", "pages/index/index": "<view class=\"head\">\n  <image class=\"avatar\" src=\"{{header.avatar}}\" mode=\"aspectFill\" />\n  <view class=\"hello\">\n    <view class=\"hello-en {{header.latin ? 'en' : ''}}\">{{header.title}}</view>\n    <view wx:if=\"{{header.host}}\" class=\"hello-host\">{{header.host}}</view>\n    <view class=\"hello-zh\">{{header.desc}}</view>\n  </view>\n  <view class=\"vip {{isMember ? 'is' : ''}}\" bindtap=\"goMember\">\n    <text>♛</text>\n    <text wx:if=\"{{isMember}}\">会员 · {{memberUntil}}到期</text>\n    <text wx:else>输入兑换码</text>\n  </view>\n</view>\n\n<view wx:if=\"{{!configured}}\" class=\"notice\">还没有配置媒体地址：请按 README 在 miniprogram/config.js 里填写 CLOUD_ENV（云开发环境 ID）。</view>\n\n<view wx:if=\"{{showRemind}}\" class=\"remind\">\n  <view class=\"remind-text\">\n    <view class=\"remind-title\">体验会员快到期了</view>\n    <view class=\"remind-sub\">到期后要输入兑换码才能{{see}}全集</view>\n  </view>\n  <view class=\"btn btn-yellow remind-btn\" bindtap=\"goMember\">输入兑换码</view>\n  <view class=\"remind-x\" bindtap=\"closeRemind\">✕</view>\n</view>\n\n<scroll-view wx:if=\"{{seriesList.length > 1}}\" class=\"series\" scroll-x enhanced show-scrollbar=\"{{false}}\">\n  <view wx:for=\"{{seriesList}}\" wx:key=\"id\" class=\"s-card {{seriesId === item.id ? 'on' : ''}} {{item.status === 'soon' ? 'soon' : ''}}\" style=\"border-color:{{item.hex}}\" data-id=\"{{item.id}}\" data-status=\"{{item.status}}\" bindtap=\"onSeries\">\n    <view class=\"s-top\"><text class=\"dot\" style=\"background:{{item.hex}}\"></text><text class=\"s-host\">{{item.host}}</text><text wx:if=\"{{item.status === 'soon'}}\" class=\"s-soon\">即将上线</text></view>\n    <view class=\"s-title\">{{item.title}}</view>\n    <view class=\"s-desc\">{{item.desc}}</view>\n  </view>\n</scroll-view>\n\n<scroll-view wx:if=\"{{colors.length}}\" class=\"chips\" scroll-x enhanced show-scrollbar=\"{{false}}\">\n  <view class=\"chip {{filter === 'all' ? 'on' : ''}}\" data-f=\"all\" bindtap=\"onFilter\">全部</view>\n  <view wx:for=\"{{colors}}\" wx:key=\"en\" class=\"chip {{filter === item.en ? 'on' : ''}}\" data-f=\"{{item.en}}\" bindtap=\"onFilter\">\n    <text class=\"dot\" style=\"background:{{item.hex}}\"></text>{{item.zh}} {{item.en}}\n  </view>\n</scroll-view>\n\n<view class=\"grid\">\n  <episode-card wx:for=\"{{list}}\" wx:key=\"id\" item=\"{{item}}\" bind:fav=\"onFav\" />\n</view>\n<view wx:if=\"{{!list.length}}\" class=\"empty\">这个颜色还在制作中～</view>\n\n<view wx:if=\"{{claim}}\" class=\"mask\" catchtouchmove=\"noop\">\n  <view class=\"sheet\">\n    <view class=\"sheet-close\" bindtap=\"closeClaim\">✕</view>\n\n    <block wx:if=\"{{claim.state === 'ask' || claim.state === 'busy'}}\">\n      <view class=\"key-circle\"><text class=\"key\">⚿</text><image class=\"key-mimi\" src=\"/images/mimi.jpg\" mode=\"aspectFill\" /></view>\n      <view class=\"sheet-title\">送你一把会员钥匙</view>\n      <view class=\"days\"><text class=\"days-n en\">7</text><text class=\"days-t\">天体验会员</text></view>\n      <view class=\"perks\"><text>全集</text><text>自动下一集</text><text>{{audioOnly ? '全部小游戏' : '投屏连播'}}</text></view>\n      <view class=\"btn btn-gold wide\" bindtap=\"claimNow\">{{claim.state === 'busy' ? '领取中…' : '立即领取'}}</view>\n      <view class=\"fine\">钥匙 {{claim.key}} · 每个微信账号可领一次</view>\n    </block>\n\n    <block wx:elif=\"{{claim.state === 'ok'}}\">\n      <view class=\"crown\">♛</view>\n      <view class=\"sheet-title en\">Yay! 领取成功</view>\n      <view class=\"sheet-sub\">会员到 {{claim.until}}，全集已解锁，播完会自动下一集</view>\n      <view class=\"btn btn-dark wide\" bindtap=\"claimPlay\">从第 1 集连着{{see}}</view>\n    </block>\n\n    <block wx:else>\n      <view class=\"crown light\">⚿</view>\n      <view class=\"sheet-title\">这把钥匙已经用过啦</view>\n      <view class=\"sheet-sub\">每个微信账号只能领一次 7 天体验。有兑换码的话可以输入兑换码{{see}}全集。</view>\n      <view class=\"btn btn-gold wide\" bindtap=\"claimToMember\">输入兑换码</view>\n    </block>\n  </view>\n</view>\n", "pages/member/member": "<view class=\"wrap\">\n  <view class=\"card-dark\">\n    <view class=\"me\">\n      <image class=\"me-img\" src=\"/images/mimi.jpg\" mode=\"aspectFill\" />\n      <view>\n        <view class=\"me-title\">♛ Mimi 会员</view>\n        <view class=\"me-sub\" wx:if=\"{{isMember}}\">{{sourceText}} · {{until}} 到期</view>\n        <view class=\"me-sub\" wx:else>还没有输入兑换码</view>\n      </view>\n    </view>\n    <view class=\"hr\"></view>\n    <view class=\"perk\"><text class=\"pi\">⏭</text><view><view class=\"pt\">自动下一集</view><view class=\"ps\">一首接一首，孩子不用一直点</view></view></view>\n    <view class=\"perk\"><text class=\"pi\">♪</text><view><view class=\"pt\">{{see}}全集</view><view class=\"ps\">所有儿歌和颜色实验，新集上线自动解锁</view></view></view>\n    <view wx:if=\"{{!audioOnly}}\" class=\"perk\"><text class=\"pi\">▭</text><view><view class=\"pt\">投屏连播</view><view class=\"ps\">在电视上连续播放整个播放列表</view></view></view>\n  </view>\n\n  <view class=\"right\">\n    <view class=\"nopay\">\n      <view class=\"h\">输入兑换码{{see}}全集</view>\n      <view class=\"nopay-text\">输入兑换码或会员钥匙，就能{{see}}全集。</view>\n    </view>\n\n    <view class=\"redeem\">\n      <input class=\"code en\" focus=\"{{focus}}\" value=\"{{code}}\" placeholder=\"输入兑换码 / 会员钥匙\" maxlength=\"24\" bindinput=\"onCode\" confirm-type=\"done\" bindconfirm=\"redeemNow\" />\n      <view class=\"btn btn-line\" bindtap=\"redeemNow\">{{busy ? '…' : '兑换'}}</view>\n    </view>\n    <view wx:if=\"{{!buy}}\" class=\"fine\">会员绑定当前微信账号，换设备也能用 · 7 天体验每个账号限领一次</view>\n    <!-- 网页版才有：收款码 + 加微信（小程序里 buy 是 null） -->\n    <view wx:if=\"{{buy}}\" class=\"buy\">\n      <view class=\"fine\">一个兑换码可以在 2 台设备上用，从第一次兑换起一年有效</view>\n      <view class=\"h buy-price\">还没有兑换码？{{buy.price}}</view>\n      <view class=\"buy-qrs\">\n        <view wx:if=\"{{buy.payImg}}\" class=\"buy-qr\"><image class=\"buy-img\" src=\"{{buy.payImg}}\" mode=\"aspectFit\" /><text>微信收款码</text></view>\n        <view wx:if=\"{{buy.contactImg}}\" class=\"buy-qr\"><image class=\"buy-img\" src=\"{{buy.contactImg}}\" mode=\"aspectFit\" /><text>加咪咪微信</text></view>\n      </view>\n      <view class=\"buy-step\">① 扫左边收款码付款，备注里填你的微信号</view>\n      <view wx:if=\"{{buy.wechat}}\" class=\"buy-step\">② 或加咪咪微信：{{buy.wechat}}（扫右边二维码）</view>\n      <view class=\"fine\">收到付款后会把兑换码发给你；续费也一样</view>\n    </view>\n  </view>\n</view>\n\n<view wx:if=\"{{done}}\" class=\"mask\" catchtouchmove=\"noop\">\n  <view class=\"sheet\">\n    <view class=\"crown\">♛</view>\n    <view class=\"s-title en\">Yay! 兑换成功</view>\n    <view class=\"s-sub\">{{done.type === 'trial' ? '7 天体验会员' : '会员'}}到 {{done.until}}，全集已解锁，播完会自动下一集</view>\n    <view class=\"row2\">\n      <view class=\"btn btn-dark grow\" bindtap=\"watch\">去{{see}}儿歌</view>\n      <view class=\"btn btn-line\" bindtap=\"closeDone\">好的</view>\n    </view>\n  </view>\n</view>\n", "pages/play/play": "<view class=\"page {{layout.cls}} {{ep.hasWords ? '' : 'no-side'}} {{ep.hasLyrics ? '' : 'no-lyrics'}}\" style=\"--c:{{ep.color.hex}}\">\n\n  <!-- 当前单词 + 本集单词：没有单词卡的课程系列不显示 -->\n  <view wx:if=\"{{ep.hasWords}}\" class=\"a-side\">\n    <view class=\"now-word\">\n      <block wx:if=\"{{word}}\">\n        <image class=\"nw-img\" src=\"{{urls.words[word.i]}}\" mode=\"aspectFill\" />\n        <view class=\"nw-en en\">{{word.en}}</view>\n        <view class=\"nw-zh\">{{word.zh}}</view>\n        <view class=\"nw-ipa\">{{word.ipa}}</view>\n      </block>\n      <view wx:else class=\"nw-wait\">唱到单词时，这里会出现单词卡</view>\n    </view>\n    <view class=\"label\">本集单词 · 点一下跳过去</view>\n    <view class=\"strip\">\n      <view wx:for=\"{{ep.words}}\" wx:key=\"en\" class=\"w {{word && word.i === index ? 'on' : ''}}\" data-i=\"{{index}}\" bindtap=\"onWord\">\n        <image class=\"w-img\" src=\"{{urls.words[index]}}\" mode=\"aspectFill\" />\n        <view class=\"w-en en\">{{item.en}}</view>\n      </view>\n    </view>\n  </view>\n\n  <!-- 听歌看图（不放视频的版本）/ 视频 / 只听歌 -->\n  <view class=\"a-stage stage\" style=\"width:{{layout.vw}}px;height:{{layout.vh}}px\">\n    <view wx:if=\"{{audioOnly || !ep.hasVideo}}\" class=\"pic-stage\" bindtap=\"toggleAudio\">\n      <image class=\"pic\" src=\"{{word ? urls.words[word.i] : (urls.poster || urls.cover)}}\" mode=\"aspectFill\" />\n      <view wx:if=\"{{word}}\" class=\"pic-word en\">{{word.en}}</view>\n      <view wx:if=\"{{!audioPlaying}}\" class=\"pic-play\">▶</view>\n    </view>\n    <video wx:elif=\"{{mode === 'video'}}\" id=\"v\" class=\"video\"\n           src=\"{{wide && urls.wide ? urls.wide : urls.video}}\" poster=\"{{urls.poster}}\"\n           autoplay object-fit=\"contain\" show-center-play-btn enable-play-gesture\n           show-casting-button show-fullscreen-btn\n           bindtimeupdate=\"onVideoTime\" bindended=\"onVideoEnded\" binderror=\"onVideoError\"\n           bindplay=\"onVideoPlay\" bindpause=\"onVideoPause\" bindloadedmetadata=\"onVideoMeta\" />\n    <view wx:else class=\"audio-stage\" bindtap=\"toggleAudio\">\n      <image class=\"disc {{audioPlaying ? 'spin' : ''}}\" src=\"{{urls.cover}}\" mode=\"aspectFill\" />\n      <view class=\"btn btn-yellow\">{{audioPlaying ? '❚❚ 暂停' : '▶ 播放'}}</view>\n      <view class=\"tip\">只听儿歌 · 锁屏、切到后台也能继续听</view>\n    </view>\n  </view>\n\n  <!-- 歌词：没有歌词时不显示 -->\n  <scroll-view wx:if=\"{{ep.hasLyrics}}\" class=\"a-lyrics lyrics\" scroll-y scroll-with-animation\n               scroll-into-view=\"{{active > 1 ? 'l' + (active - 1) : 'l0'}}\">\n    <view wx:for=\"{{ep.lyrics}}\" wx:key=\"start\" id=\"l{{index}}\" class=\"line {{index === active ? 'on' : ''}}\"\n          data-i=\"{{index}}\" bindtap=\"onLine\">\n      <view class=\"l-en en\">{{item.en}}</view>\n      <view class=\"l-zh\">{{item.zh}}</view>\n    </view>\n  </scroll-view>\n\n  <!-- 接下来 + 控制 -->\n  <view class=\"a-panel\">\n    <view wx:if=\"{{next}}\" class=\"upnext\">\n      <view class=\"un-dot\" style=\"background:{{next.color.hex}}\"></view>\n      <view class=\"un-text\">\n        <view class=\"un-label\">{{isMember && playMode === 'seq' ? '接下来 · 自动播放' : '下一' + (next.unit || '集')}}</view>\n        <view class=\"un-title\">第{{next.no}}{{next.unit || '集'}}{{next.color.zh ? ' · ' + next.color.zh : ''}}</view>\n      </view>\n      <view wx:if=\"{{isMember}}\" class=\"vip-tag\">♛ 会员连播</view>\n    </view>\n\n    <view class=\"controls\">\n      <view class=\"c-play\" bindtap=\"togglePlay\">{{(mode === 'video' ? playing : audioPlaying) ? '❚❚' : '▶'}}</view>\n      <view class=\"c-btn\" bindtap=\"goNext\" wx:if=\"{{next}}\">⏭</view>\n      <view class=\"c-pill {{playMode === 'seq' ? 'hot' : ''}}\" bindtap=\"cyclePlayMode\">{{modeText}}</view>\n      <view class=\"c-space\"></view>\n      <view wx:if=\"{{ep.hasAudio && ep.hasVideo && !audioOnly}}\" class=\"seg\">\n        <view class=\"seg-i {{mode === 'video' ? 'on' : ''}}\" data-m=\"video\" bindtap=\"setMode\">看动画</view>\n        <view class=\"seg-i {{mode === 'audio' ? 'on' : ''}}\" data-m=\"audio\" bindtap=\"setMode\">只听歌</view>\n      </view>\n      <view wx:if=\"{{mode === 'video' && !ep.landscape && urls.wide}}\" class=\"c-pill {{wide ? 'hot' : ''}}\" bindtap=\"toggleWide\">{{wide ? '竖屏' : '大屏/投屏'}}</view>\n      <view class=\"c-btn {{fav ? 'fav' : ''}}\" bindtap=\"toggleFav\">{{fav ? '♥' : '♡'}}</view>\n    </view>\n    <view wx:if=\"{{audioOnly || !ep.hasVideo}}\" class=\"cast-tip\">锁屏、切到后台也能继续听</view>\n    <view wx:elif=\"{{mode === 'video' && layout.land}}\" class=\"cast-tip\">投屏到电视：点视频上的投屏按钮，选同一 Wi‑Fi 下的电视</view>\n  </view>\n</view>\n\n<!-- 会员：倒计时自动下一集 -->\n<view wx:if=\"{{end && end.type === 'countdown'}}\" class=\"mask\" catchtouchmove=\"noop\">\n  <view class=\"sheet\">\n    <view class=\"cd-row\">\n      <view class=\"cd-label\">接下来</view>\n      <view class=\"cd-n en\">{{end.n}}</view>\n    </view>\n    <view class=\"cd-next\">\n      <view class=\"cd-cover\" style=\"background:{{end.next.color.hex}}\"></view>\n      <view class=\"cd-info\">\n        <view class=\"cd-badge\" style=\"background:{{end.next.color.hex}}\">第{{end.next.no}}{{end.next.unit || '集'}}{{end.next.color.zh ? ' · ' + end.next.color.zh : ''}}</view>\n        <view class=\"cd-title en\">{{end.next.title.en}}</view>\n      </view>\n    </view>\n    <view class=\"row2\">\n      <view class=\"btn btn-dark grow\" bindtap=\"goNext\">▶ 立即播放</view>\n      <view class=\"btn btn-line\" bindtap=\"cancelEnd\">取消</view>\n    </view>\n  </view>\n</view>\n\n<!-- 播完停止（非会员 / 播完停止模式） -->\n<view wx:if=\"{{end && end.type === 'stop'}}\" class=\"mask\" catchtouchmove=\"noop\">\n  <view class=\"end-wrap\">\n    <view class=\"end-left\">\n      <image class=\"end-mimi\" src=\"/images/mimi.jpg\" mode=\"aspectFill\" />\n      <view class=\"end-title en\">Bye-bye, {{ep.color.en}}!</view>\n      <view class=\"end-sub\">第{{ep.no}}{{ep.unit || '集'}}播完啦</view>\n      <view class=\"row2\">\n        <view class=\"btn btn-line light grow\" bindtap=\"replay\">↻ 再{{see}}一遍</view>\n        <view wx:if=\"{{end.canNext}}\" class=\"btn btn-yellow grow\" bindtap=\"goNext\">下一{{ep.unit || '集'}} ⏭</view>\n      </view>\n      <view wx:if=\"{{end.next && end.nextLocked}}\" class=\"end-note\">第{{end.next.no}}{{end.next.unit || '集'}}要输入兑换码</view>\n      <view class=\"end-close\" bindtap=\"cancelEnd\">关闭</view>\n    </view>\n    <view wx:if=\"{{!isMember}}\" class=\"upsell\">\n      <view class=\"up-title\">输入兑换码{{see}}全集</view>\n      <view class=\"up-li\">✓ 播完自动下一集，不用一直点</view>\n      <view class=\"up-li\">{{audioOnly ? '✓ 全部单词卡和小游戏' : '✓ 投屏到电视也能连着播'}}</view>\n      <view class=\"up-li\">✓ {{see}}全集</view>\n      <view class=\"btn btn-gold\" bindtap=\"goMember\">输入兑换码</view>\n      <view class=\"up-fine\">家长操作</view>\n    </view>\n  </view>\n</view>\n", "pages/words/words": "<scroll-view wx:if=\"{{seriesList.length > 1}}\" class=\"series\" scroll-x enhanced show-scrollbar=\"{{false}}\">\n  <view wx:for=\"{{seriesList}}\" wx:key=\"id\" class=\"s-card {{seriesId === item.id ? 'on' : ''}} {{item.status === 'soon' ? 'soon' : ''}}\" style=\"border-color:{{item.hex}}\" data-id=\"{{item.id}}\" data-status=\"{{item.status}}\" bindtap=\"onSeries\">\n    <view class=\"s-top\"><text class=\"dot\" style=\"background:{{item.hex}}\"></text><text class=\"s-host\">{{item.host}}</text><text wx:if=\"{{item.status === 'soon'}}\" class=\"s-soon\">即将上线</text></view>\n    <view class=\"s-title\">{{item.title}}</view>\n  </view>\n</scroll-view>\n\n<scroll-view wx:if=\"{{!empty && colors.length}}\" class=\"chips\" scroll-x enhanced show-scrollbar=\"{{false}}\">\n  <view class=\"chip {{filter === 'all' ? 'on' : ''}}\" data-f=\"all\" bindtap=\"onFilter\">全部单词</view>\n  <view wx:for=\"{{colors}}\" wx:key=\"en\" class=\"chip {{filter === item.en ? 'on' : ''}}\" data-f=\"{{item.en}}\" bindtap=\"onFilter\">\n    <text class=\"dot\" style=\"background:{{item.hex}}\"></text>{{item.zh}} {{item.en}}\n  </view>\n</scroll-view>\n<view wx:if=\"{{!empty}}\" class=\"tip\">点卡片听歌里唱这个词的那一句 · 长按{{audioOnly ? '听整首歌' : '看整集动画'}}</view>\n\n<view wx:if=\"{{!empty}}\" class=\"grid\">\n  <view wx:for=\"{{words}}\" wx:key=\"key\" class=\"card {{playing === item.key ? 'on' : ''}}\" style=\"--c:{{item.color.hex}}\"\n        data-i=\"{{index}}\" bindtap=\"onTap\" bindlongpress=\"onLongPress\">\n    <view class=\"pic\">\n      <image class=\"img {{item.shift ? 'shift' : ''}}\" src=\"{{item.img}}\" mode=\"aspectFill\" lazy-load />\n      <view wx:if=\"{{playing === item.key}}\" class=\"playing\">♪ 播放中</view>\n    </view>\n    <view class=\"w-en en\">{{item.en}}</view>\n    <view class=\"row\"><text class=\"w-zh\">{{item.zh}}</text><text class=\"ipa\">{{item.ipa}}</text></view>\n  </view>\n</view>\n<view wx:if=\"{{empty}}\" class=\"empty\">这个系列还没有单词卡，可以先去{{audioOnly ? '听歌' : '看视频'}}，或换一个系列。</view>\n<view wx:elif=\"{{!words.length}}\" class=\"empty\">还没有单词</view>\n"}, json: {"app": {"pages": ["pages/index/index", "pages/words/words", "pages/games/games", "pages/favs/favs", "pages/play/play", "pages/member/member", "pages/game-match/game-match", "pages/game-find/game-find", "pages/game-spell/game-spell"], "window": {"navigationBarTitleText": "咪咪色彩英语", "navigationBarBackgroundColor": "#FFC93C", "navigationBarTextStyle": "black", "backgroundColor": "#FFF7E8", "backgroundTextStyle": "dark", "pageOrientation": "auto"}, "tabBar": {"custom": true, "color": "#5C3D14", "selectedColor": "#FFFFFF", "backgroundColor": "#FFFFFF", "list": [{"pagePath": "pages/index/index", "text": "儿歌"}, {"pagePath": "pages/words/words", "text": "单词卡"}, {"pagePath": "pages/games/games", "text": "小游戏"}, {"pagePath": "pages/favs/favs", "text": "收藏"}]}, "requiredBackgroundModes": ["audio"], "resizable": true, "style": "v2", "sitemapLocation": "sitemap.json", "lazyCodeLoading": "requiredComponents"}, "components/episode-card/episode-card": {"component": true}, "custom-tab-bar/index": {"component": true}, "pages/favs/favs": {"navigationBarTitleText": "我的收藏", "usingComponents": {"episode-card": "/components/episode-card/episode-card"}}, "pages/game-find/game-find": {"navigationBarTitleText": "找一找 Find the Color"}, "pages/game-match/game-match": {"navigationBarTitleText": "配一配 Color Match"}, "pages/game-spell/game-spell": {"navigationBarTitleText": "拼一拼 Spell it"}, "pages/games/games": {"navigationBarTitleText": "色卡小游戏"}, "pages/index/index": {"navigationBarTitleText": "咪咪色彩英语", "usingComponents": {"episode-card": "/components/episode-card/episode-card"}}, "pages/member/member": {"navigationBarTitleText": "Mimi 会员"}, "pages/play/play": {"navigationBarTitleText": "儿歌", "navigationBarBackgroundColor": "#2B1D12", "navigationBarTextStyle": "white", "backgroundColor": "#2B1D12", "pageOrientation": "auto"}, "pages/words/words": {"navigationBarTitleText": "单词卡"}} };
window.__MP__.modules["app"] = function (require, module, exports) {
const config = require('./config');

App({
  globalData: { member: null },
  onLaunch() {
    if (config.CLOUD_ENV && wx.cloud) {
      wx.cloud.init({ env: config.CLOUD_ENV, traceUser: false });
      require('./utils/store').refresh(true); // 一启动就去拿最新的剧集列表
    }
  }
});

};
window.__MP__.modules["components/episode-card/episode-card"] = function (require, module, exports) {
// item: { id, no, color, title, cover, fav, free, locked }
Component({
  properties: { item: { type: Object, value: {} } },
  methods: {
    onOpen() {
      const it = this.data.item;
      wx.navigateTo({ url: it.locked ? '/pages/member/member?from=lock' : '/pages/play/play?id=' + it.id });
    },
    onFav() {
      this.triggerEvent('fav', { id: this.data.item.id });
    }
  }
});

};
window.__MP__.modules["config__mp"] = function (require, module, exports) {
// 小程序端配置
module.exports = {
  // 云开发环境 ID（推荐）。填了以后：视频/图片通过云函数拿临时链接，会员集的视频别人拿不到。
  CLOUD_ENV: '',

  // 不用云开发时的媒体地址前缀（https://你的CDN/）。只适合开发预览：会员内容无法保护，也没有会员功能。
  MEDIA_BASE: '',

  // 前几集免费，要和 cloudfunctions/member/config.js 里的 FREE_EPISODES 一致
  FREE_EPISODES: 3,

  // true = 不放视频（个人主体小程序：视频服务不对个人开放）。播放页改成「听歌看图」，只有视频的系列不显示。
  // 以后用企业主体、开通了视频类目，改成 false 就回到看动画的版本。
  AUDIO_ONLY: true,

  // 开发调试用：true = 把自己当作会员（上线前一定改回 false）
  DEV_MEMBER: false
};

};
window.__MP__.modules["config"] = function (require, module, exports) {
module.exports = Object.assign(require('./config__mp'), {"AUDIO_ONLY": true, "CLOUD_ENV": "cloud1-d2guejnqud92f5860", "MEDIA_BASE": "https://cloud1-d2guejnqud92f5860.storage.tcloudbase.com/"});
};
window.__MP__.modules["custom-tab-bar/index"] = function (require, module, exports) {
Component({
  data: {
    selected: 0,
    list: [
      { path: '/pages/index/index', text: '儿歌', icon: '♪' },
      { path: '/pages/words/words', text: '单词卡', icon: 'Aa' },
      { path: '/pages/games/games', text: '小游戏', icon: '★' },
      { path: '/pages/favs/favs', text: '收藏', icon: '♥' }
    ]
  },
  methods: {
    go(e) {
      const i = e.currentTarget.dataset.i;
      if (i === this.data.selected) return;
      wx.switchTab({ url: this.data.list[i].path });
    }
  }
});

};
window.__MP__.modules["data/episodes"] = function (require, module, exports) {
module.exports = [{"id": "01-red", "series": "mimi-songs", "unit": "集", "no": 1, "color": {"en": "Red", "zh": "红色", "hex": "#E8352E"}, "title": {"en": "Red, Red, I See Red", "zh": "红色红色我看到红色"}, "landscape": false, "duration": 49.584, "video": "episodes/01-red/red_episode1_final.mp4", "videoWide": "episodes/01-red/red_episode1_final_wide.mp4", "audio": "episodes/01-red/song/song_pro_v6.mp3", "cover": "episodes/01-red/thumbs/frame02.jpg", "poster": "episodes/01-red/storyboard/frame02.jpg", "lyrics": [{"start": 1.6, "end": 7.3, "en": "Red! Red!", "zh": "红色！"}, {"start": 7.6, "end": 10.6, "en": "Red, red, I see red!", "zh": "红色红色，我看到红色！"}, {"start": 10.6, "end": 14.1, "en": "Red, red, I see red!", "zh": "红色红色，我看到红色！"}, {"start": 14.2, "end": 17.5, "en": "Apple, apple, red apple!", "zh": "红红的苹果，苹果！"}, {"start": 17.5, "end": 20.6, "en": "Apple, apple, red apple!", "zh": "红红的苹果，苹果！"}, {"start": 20.6, "end": 24.5, "en": "Sun, sun, red sun!", "zh": "红红的太阳，太阳！"}, {"start": 24.5, "end": 27.6, "en": "Sun, sun, red sun!", "zh": "红红的太阳，太阳！"}, {"start": 27.5, "end": 31.75, "en": "Fire truck, fire truck, nee-naw!", "zh": "红红的消防车，嘀嘟！"}, {"start": 31.75, "end": 34.4, "en": "Fire truck, nee-naw!", "zh": "红红的消防车，嘀嘟！"}, {"start": 34.5, "end": 37.9, "en": "Red, red, I see red!", "zh": "红色红色，我看到红色！"}, {"start": 37.9, "end": 42.0, "en": "Red, red, I see red!", "zh": "红色红色，我看到红色！"}, {"start": 42.7, "end": 45.2, "en": "What color? RED!", "zh": "什么颜色？红色！"}, {"start": 45.2, "end": 49.4, "en": "What color? RED!", "zh": "什么颜色？红色！"}], "words": [{"en": "apple", "zh": "苹果", "ipa": "/ˈæp.əl/", "start": 13.98, "end": 20.48, "image": "episodes/01-red/thumbs/frame03.jpg"}, {"en": "sun", "zh": "太阳", "ipa": "/sʌn/", "start": 20.48, "end": 27.39, "image": "episodes/01-red/thumbs/frame06.jpg"}, {"en": "fire truck", "zh": "消防车", "ipa": "/ˈfaɪər trʌk/", "start": 27.39, "end": 34.34, "image": "episodes/01-red/thumbs/frame08.jpg"}], "spell": [{"w": "red", "zh": "红色", "image": "episodes/01-red/thumbs/frame02.jpg", "start": 7.6, "end": 10.6, "lyric": "Red, red, I see red!"}, {"w": "apple", "zh": "苹果", "image": "episodes/01-red/thumbs/frame03.jpg", "start": 13.98, "end": 20.48, "lyric": "Apple, apple, red apple!"}, {"w": "sun", "zh": "太阳", "image": "episodes/01-red/thumbs/frame06.jpg", "start": 20.48, "end": 27.39, "lyric": "Sun, sun, red sun!"}], "game": true}, {"id": "02-yellow", "series": "mimi-songs", "unit": "集", "no": 2, "color": {"en": "Yellow", "zh": "黄色", "hex": "#F5C518"}, "title": {"en": "Yellow, Hello!", "zh": "黄色，你好！"}, "landscape": true, "duration": 131.664, "video": "episodes/02-yellow/yellow_episode2_1080p_web.mp4", "videoWide": "", "audio": "episodes/02-yellow/song/song_yellow_v6.mp3", "cover": "episodes/02-yellow/thumbs/frame01.jpg", "poster": "episodes/02-yellow/storyboard/frame01.jpg", "lyrics": [{"start": 19.7, "end": 28.8, "en": "Yellow, yellow, hello yellow!", "zh": "黄色黄色，你好黄色！"}, {"start": 28.9, "end": 37.4, "en": "Yellow here, yellow there!", "zh": "这里黄，那里黄！"}, {"start": 37.8, "end": 48.0, "en": "Banana, banana, yellow banana!", "zh": "香蕉香蕉，黄香蕉！"}, {"start": 48.2, "end": 55.6, "en": "Lemon, lemon, sour lemon!", "zh": "柠檬柠檬，酸柠檬！"}, {"start": 56.0, "end": 64.8, "en": "Yellow, yellow, hello yellow!", "zh": "黄色黄色，你好黄色！"}, {"start": 64.9, "end": 73.4, "en": "Yellow here, yellow there!", "zh": "这里黄，那里黄！"}, {"start": 73.9, "end": 82.3, "en": "Little chick, little chick, peep-peep-peep!", "zh": "小鸡小鸡，叽叽叽！"}, {"start": 82.5, "end": 91.2, "en": "Sunflowers sway, sway, sway!", "zh": "向日葵，摇呀摇！"}, {"start": 91.5, "end": 99.7, "en": "Yellow, yellow, hello yellow!", "zh": "黄色黄色，你好黄色！"}, {"start": 99.9, "end": 108.2, "en": "Paint a little yellow chick!", "zh": "画一只小黄鸡！"}, {"start": 108.5, "end": 116.9, "en": "Bye-bye, yellow!", "zh": "黄色，再见！"}, {"start": 117.2, "end": 121.1, "en": "What color is it?", "zh": "这是什么颜色？"}, {"start": 121.3, "end": 131.4, "en": "YELLOW!", "zh": "黄色！"}], "words": [{"en": "banana", "zh": "香蕉", "ipa": "/bəˈnænə/", "start": 37.8, "end": 48.2, "image": "episodes/02-yellow/thumbs/frame02.jpg"}, {"en": "lemon", "zh": "柠檬", "ipa": "/ˈlemən/", "start": 48.2, "end": 56.0, "image": "episodes/02-yellow/thumbs/frame03.jpg"}, {"en": "chick", "zh": "小鸡", "ipa": "/tʃɪk/", "start": 73.9, "end": 82.5, "image": "episodes/02-yellow/thumbs/frame04.jpg"}, {"en": "sunflower", "zh": "向日葵", "ipa": "/ˈsʌnˌflaʊər/", "start": 82.5, "end": 91.5, "image": "episodes/02-yellow/thumbs/frame05.jpg"}], "spell": [{"w": "yellow", "zh": "黄色", "image": "episodes/02-yellow/thumbs/frame01.jpg", "start": 19.7, "end": 28.8, "lyric": "Yellow, yellow, hello yellow!"}, {"w": "banana", "zh": "香蕉", "image": "episodes/02-yellow/thumbs/frame02.jpg", "start": 37.8, "end": 48.2, "lyric": "Banana, banana, yellow banana!"}, {"w": "lemon", "zh": "柠檬", "image": "episodes/02-yellow/thumbs/frame03.jpg", "start": 48.2, "end": 56.0, "lyric": "Lemon, lemon, sour lemon!"}, {"w": "chick", "zh": "小鸡", "image": "episodes/02-yellow/thumbs/frame04.jpg", "start": 73.9, "end": 82.5, "lyric": "Little chick, little chick, peep-peep-peep!"}], "game": true}, {"id": "03-blue", "series": "mimi-songs", "unit": "集", "no": 3, "color": {"en": "Blue", "zh": "蓝色", "hex": "#2F7DE1"}, "title": {"en": "Blue, Blue, I See Blue", "zh": "蓝色蓝色我看到蓝色"}, "landscape": false, "duration": 52.375, "video": "episodes/03-blue/blue_episode_final_nolag_web.mp4", "videoWide": "", "audio": "episodes/03-blue/song/I_See_Blue.mp3", "cover": "episodes/03-blue/thumbs/frame01.jpg", "poster": "episodes/03-blue/storyboard/frame01.jpg", "lyrics": [{"start": 1.56, "end": 5.6, "en": "Blue! Blue! 蓝色!", "zh": "蓝色！蓝色！"}, {"start": 6.0, "end": 13.5, "en": "Blue, blue, I see blue!", "zh": "蓝色蓝色，我看到蓝色！"}, {"start": 13.56, "end": 21.42, "en": "Sky, sky, blue sky!", "zh": "蓝蓝的天空，天空！"}, {"start": 21.42, "end": 28.98, "en": "Ocean, ocean, blue ocean!", "zh": "蓝蓝的大海，大海！"}, {"start": 28.98, "end": 36.72, "en": "Blueberry, blueberry, yummy!", "zh": "蓝蓝的蓝莓，好吃！"}, {"start": 36.72, "end": 44.42, "en": "Blue, blue, I see blue!", "zh": "蓝色蓝色，我看到蓝色！"}, {"start": 44.68, "end": 47.3, "en": "What color? BLUE!", "zh": "什么颜色？蓝色！"}, {"start": 47.98, "end": 51.9, "en": "What color? BLUE!", "zh": "什么颜色？蓝色！"}], "words": [{"en": "sky", "zh": "天空", "ipa": "/skaɪ/", "start": 13.56, "end": 21.42, "image": "episodes/03-blue/thumbs/frame02.jpg"}, {"en": "ocean", "zh": "大海", "ipa": "/ˈoʊ.ʃən/", "start": 21.42, "end": 28.98, "image": "episodes/03-blue/thumbs/frame03.jpg"}, {"en": "blueberry", "zh": "蓝莓", "ipa": "/ˈbluːˌber.i/", "start": 28.98, "end": 36.72, "image": "episodes/03-blue/thumbs/frame04.jpg"}], "spell": [{"w": "blue", "zh": "蓝色", "image": "episodes/03-blue/thumbs/frame01.jpg", "start": 6.0, "end": 13.5, "lyric": "Blue, blue, I see blue!"}, {"w": "sky", "zh": "天空", "image": "episodes/03-blue/thumbs/frame02.jpg", "start": 13.56, "end": 21.42, "lyric": "Sky, sky, blue sky!"}, {"w": "ocean", "zh": "大海", "image": "episodes/03-blue/thumbs/frame03.jpg", "start": 21.42, "end": 28.98, "lyric": "Ocean, ocean, blue ocean!"}], "game": true}, {"id": "04-green", "series": "mimi-songs", "unit": "集", "no": 4, "color": {"en": "Green", "zh": "绿色", "hex": "#3CB44B"}, "title": {"en": "Green, Green, I See Green", "zh": "绿色绿色我看到绿色"}, "landscape": false, "duration": 50.04, "video": "episodes/04-green/green_episode4_1080x1920_web.mp4", "videoWide": "", "audio": "episodes/04-green/song/green_v1.mp3", "cover": "episodes/04-green/thumbs/frame01.jpg", "poster": "episodes/04-green/storyboard/frame01.jpg", "lyrics": [{"start": 1.62, "end": 5.5, "en": "Green! Green!", "zh": "绿色！"}, {"start": 5.6, "end": 8.5, "en": "Green, green, I see green!", "zh": "绿色绿色，我看到绿色！"}, {"start": 9.12, "end": 12.4, "en": "Green, green, I see green!", "zh": "绿色绿色，我看到绿色！"}, {"start": 12.5, "end": 14.8, "en": "Frog, frog, green frog!", "zh": "绿绿的青蛙，青蛙！"}, {"start": 15.84, "end": 22.2, "en": "Frog, frog, green frog!", "zh": "绿绿的青蛙，青蛙！"}, {"start": 22.48, "end": 29.4, "en": "Leaf, leaf, green leaf!", "zh": "绿绿的叶子，叶子！"}, {"start": 29.64, "end": 36.2, "en": "Turtle, turtle, slow turtle!", "zh": "绿绿的乌龟，慢慢爬！"}, {"start": 36.4, "end": 39.4, "en": "Green, green, I see green!", "zh": "绿色绿色，我看到绿色！"}, {"start": 39.9, "end": 43.1, "en": "Green, green, I see green!", "zh": "绿色绿色，我看到绿色！"}, {"start": 43.22, "end": 46.4, "en": "Find it! What color? GREEN!", "zh": "找一找！什么颜色？绿色！"}, {"start": 46.5, "end": 50.0, "en": "Find it! What color? GREEN!", "zh": "找一找！什么颜色？绿色！"}], "words": [{"en": "frog", "zh": "青蛙", "ipa": "/frɑːɡ/", "start": 12.5, "end": 22.48, "image": "episodes/04-green/thumbs/frame03.jpg"}, {"en": "leaf", "zh": "叶子", "ipa": "/liːf/", "start": 22.48, "end": 29.64, "image": "episodes/04-green/thumbs/frame04.jpg"}, {"en": "turtle", "zh": "乌龟", "ipa": "/ˈtɜːr.tl/", "start": 29.64, "end": 36.4, "image": "episodes/04-green/thumbs/frame05.jpg"}], "spell": [{"w": "green", "zh": "绿色", "image": "episodes/04-green/thumbs/frame01.jpg", "start": 5.6, "end": 8.5, "lyric": "Green, green, I see green!"}, {"w": "frog", "zh": "青蛙", "image": "episodes/04-green/thumbs/frame03.jpg", "start": 12.5, "end": 22.48, "lyric": "Frog, frog, green frog!"}, {"w": "leaf", "zh": "叶子", "image": "episodes/04-green/thumbs/frame04.jpg", "start": 22.48, "end": 29.64, "lyric": "Leaf, leaf, green leaf!"}, {"w": "turtle", "zh": "乌龟", "image": "episodes/04-green/thumbs/frame05.jpg", "start": 29.64, "end": 36.4, "lyric": "Turtle, turtle, slow turtle!"}], "game": true}, {"id": "05-orange", "series": "mimi-songs", "unit": "集", "no": 5, "color": {"en": "Orange", "zh": "橙色", "hex": "#F08A2A"}, "title": {"en": "Orange, Orange, I See Orange", "zh": "橙色橙色我看到橙色"}, "landscape": false, "duration": 52.824, "video": "episodes/05-orange/orange_episode5_1080x1920_web.mp4", "videoWide": "", "audio": "episodes/05-orange/song/orange_v1.mp3", "cover": "episodes/05-orange/thumbs/frame01.jpg", "poster": "episodes/05-orange/storyboard/frame01.jpg", "lyrics": [{"start": 4.04, "end": 8.1, "en": "Orange! Orange!", "zh": "橙色！"}, {"start": 8.26, "end": 11.6, "en": "Orange, orange, I see orange!", "zh": "橙色橙色，我看到橙色！"}, {"start": 12.0, "end": 15.2, "en": "Orange, orange, I see orange!", "zh": "橙色橙色，我看到橙色！"}, {"start": 15.32, "end": 21.5, "en": "Orange, orange, juicy orange!", "zh": "橙橙的橙子，橙子！"}, {"start": 21.66, "end": 28.0, "en": "Pumpkin, pumpkin, big pumpkin!", "zh": "橙橙的南瓜，南瓜！"}, {"start": 28.14, "end": 35.4, "en": "Carrot, carrot, crunchy carrot!", "zh": "橙橙的胡萝卜，胡萝卜！"}, {"start": 35.56, "end": 38.2, "en": "Orange, orange, I see orange!", "zh": "橙色橙色，我看到橙色！"}, {"start": 38.3, "end": 41.3, "en": "Orange, orange, I see orange!", "zh": "橙色橙色，我看到橙色！"}, {"start": 41.46, "end": 45.2, "en": "Count! One, two, three! ORANGE!", "zh": "数一数！一，二，三！橙色！"}, {"start": 47.8, "end": 51.2, "en": "Count! One, two, three! ORANGE!", "zh": "数一数！一，二，三！橙色！"}], "words": [{"en": "orange", "zh": "橙子", "ipa": "/ˈɔːr.ɪndʒ/", "start": 15.32, "end": 21.66, "image": "episodes/05-orange/thumbs/frame03.jpg"}, {"en": "pumpkin", "zh": "南瓜", "ipa": "/ˈpʌmp.kɪn/", "start": 21.66, "end": 28.14, "image": "episodes/05-orange/thumbs/frame04.jpg"}, {"en": "carrot", "zh": "胡萝卜", "ipa": "/ˈker.ət/", "start": 28.14, "end": 35.56, "image": "episodes/05-orange/thumbs/frame05.jpg"}], "spell": [{"w": "orange", "zh": "橙色", "image": "episodes/05-orange/thumbs/frame01.jpg", "start": 8.26, "end": 11.6, "lyric": "Orange, orange, I see orange!"}, {"w": "carrot", "zh": "胡萝卜", "image": "episodes/05-orange/thumbs/frame05.jpg", "start": 28.14, "end": 35.56, "lyric": "Carrot, carrot, crunchy carrot!"}], "game": true}, {"id": "06-purple", "series": "mimi-songs", "unit": "集", "no": 6, "color": {"en": "Purple", "zh": "紫色", "hex": "#8A5BB8"}, "title": {"en": "Purple, Purple, I See Purple", "zh": "紫色紫色我看到紫色"}, "landscape": false, "duration": 51.192, "video": "episodes/06-purple/purple_episode6_1080x1920_web.mp4", "videoWide": "", "audio": "episodes/06-purple/song/purple_v2.mp3", "cover": "episodes/06-purple/thumbs/frame01.jpg", "poster": "episodes/06-purple/storyboard/frame01.jpg", "lyrics": [{"start": 3.84, "end": 7.5, "en": "Purple! Purple!", "zh": "紫色！"}, {"start": 7.84, "end": 11.3, "en": "Purple, purple, I see purple!", "zh": "紫色紫色，我看到紫色！"}, {"start": 11.38, "end": 14.6, "en": "Purple, purple, I see purple!", "zh": "紫色紫色，我看到紫色！"}, {"start": 14.74, "end": 21.5, "en": "Grape, grape, purple grape!", "zh": "紫紫的葡萄，葡萄！"}, {"start": 21.62, "end": 28.2, "en": "Eggplant, eggplant, shiny eggplant!", "zh": "紫紫的茄子，茄子！"}, {"start": 28.34, "end": 35.5, "en": "Flower, flower, purple flower!", "zh": "紫紫的花朵，花朵！"}, {"start": 35.7, "end": 38.8, "en": "Purple, purple, I see purple!", "zh": "紫色紫色，我看到紫色！"}, {"start": 38.88, "end": 42.4, "en": "Purple, purple, I see purple!", "zh": "紫色紫色，我看到紫色！"}, {"start": 42.6, "end": 45.6, "en": "Guess! What color? PURPLE!", "zh": "猜一猜！什么颜色？紫色！"}, {"start": 45.6, "end": 50.0, "en": "Guess! What color? PURPLE!", "zh": "猜一猜！什么颜色？紫色！"}], "words": [{"en": "grape", "zh": "葡萄", "ipa": "/greɪp/", "start": 14.74, "end": 21.62, "image": "episodes/06-purple/thumbs/frame03.jpg"}, {"en": "eggplant", "zh": "茄子", "ipa": "/ˈeɡ.plænt/", "start": 21.62, "end": 28.34, "image": "episodes/06-purple/thumbs/frame04.jpg"}, {"en": "flower", "zh": "紫花", "ipa": "/ˈflaʊ.ər/", "start": 28.34, "end": 35.7, "image": "episodes/06-purple/thumbs/frame05.jpg"}], "spell": [{"w": "purple", "zh": "紫色", "image": "episodes/06-purple/thumbs/frame01.jpg", "start": 7.84, "end": 11.3, "lyric": "Purple, purple, I see purple!"}, {"w": "grape", "zh": "葡萄", "image": "episodes/06-purple/thumbs/frame03.jpg", "start": 14.74, "end": 21.62, "lyric": "Grape, grape, purple grape!"}, {"w": "flower", "zh": "紫花", "image": "episodes/06-purple/thumbs/frame05.jpg", "start": 28.34, "end": 35.7, "lyric": "Flower, flower, purple flower!"}], "game": true}, {"id": "07-pink", "series": "mimi-songs", "unit": "集", "no": 7, "color": {"en": "Pink", "zh": "粉色", "hex": "#FF3EA5"}, "title": {"en": "Pink, Hello!", "zh": "粉色，你好！"}, "landscape": true, "duration": 55.0, "video": "episodes/07-pink/pink_episode7_1080p_web.mp4", "videoWide": "", "audio": "episodes/07-pink/song/pink_v2.mp3", "cover": "episodes/07-pink/thumbs/frame01.jpg", "poster": "episodes/07-pink/storyboard/frame01.jpg", "lyrics": [{"start": 1.5, "end": 8.3, "en": "Pink, pink, hello pink!", "zh": "粉色粉色，你好粉色！"}, {"start": 8.4, "end": 14.9, "en": "Pink pig, pink pig, oink oink!", "zh": "粉色小猪，哼哼哼！"}, {"start": 15.0, "end": 21.8, "en": "Pink bow, pink bow, tie a bow!", "zh": "粉色蝴蝶结，系一系！"}, {"start": 21.9, "end": 28.8, "en": "Pink rose, pink rose, sniff sniff, so sweet!", "zh": "粉色玫瑰，闻一闻，真香！"}, {"start": 28.9, "end": 35.3, "en": "Pink donut, pink donut, yum yum yum!", "zh": "粉色甜甜圈，好好吃！"}, {"start": 35.4, "end": 39.2, "en": "Pink, pink, hello pink!", "zh": "粉色粉色，你好粉色！"}, {"start": 39.3, "end": 47.4, "en": "Paint a pink pig, oink oink!", "zh": "画只小猪，哼哼哼！"}, {"start": 47.6, "end": 51.5, "en": "What color is it?", "zh": "这是什么颜色？"}, {"start": 51.6, "end": 55.0, "en": "PINK!", "zh": "粉色！"}], "words": [{"en": "pink", "zh": "粉色", "ipa": "/pɪŋk/", "start": 1.5, "end": 8.3, "image": "episodes/07-pink/thumbs/frame01.jpg"}, {"en": "pig", "zh": "小猪", "ipa": "/pɪɡ/", "start": 8.4, "end": 14.9, "image": "episodes/07-pink/thumbs/frame02.jpg"}, {"en": "bow", "zh": "蝴蝶结", "ipa": "/boʊ/", "start": 15.0, "end": 21.8, "image": "episodes/07-pink/thumbs/frame03.jpg"}, {"en": "rose", "zh": "玫瑰", "ipa": "/roʊz/", "start": 21.9, "end": 28.8, "image": "episodes/07-pink/thumbs/frame04.jpg"}, {"en": "donut", "zh": "甜甜圈", "ipa": "/ˈdoʊnʌt/", "start": 28.9, "end": 35.3, "image": "episodes/07-pink/thumbs/frame05.jpg"}, {"en": "paint", "zh": "画画", "ipa": "/peɪnt/", "start": 39.3, "end": 47.4, "image": "episodes/07-pink/thumbs/frame06.jpg"}], "spell": [{"w": "pink", "zh": "粉色", "image": "episodes/07-pink/thumbs/frame01.jpg", "start": 8.4, "end": 14.9, "lyric": "Pink pig, pink pig, oink oink!"}, {"w": "pig", "zh": "小猪", "image": "episodes/07-pink/thumbs/frame02.jpg", "start": 8.4, "end": 14.9, "lyric": "Pink pig, pink pig, oink oink!"}, {"w": "bow", "zh": "蝴蝶结", "image": "episodes/07-pink/thumbs/frame03.jpg", "start": 15.0, "end": 21.8, "lyric": "Pink bow, pink bow, tie a bow!"}, {"w": "rose", "zh": "玫瑰", "image": "episodes/07-pink/thumbs/frame04.jpg", "start": 21.9, "end": 28.8, "lyric": "Pink rose, pink rose, sniff sniff, so sweet!"}, {"w": "donut", "zh": "甜甜圈", "image": "episodes/07-pink/thumbs/frame05.jpg", "start": 28.9, "end": 35.3, "lyric": "Pink donut, pink donut, yum yum yum!"}, {"w": "paint", "zh": "画画", "image": "episodes/07-pink/thumbs/frame06.jpg", "start": 39.3, "end": 47.4, "lyric": "Paint a pink pig, oink oink!"}], "game": true}, {"id": "08-brown", "series": "mimi-songs", "unit": "集", "no": 8, "color": {"en": "Brown", "zh": "棕色", "hex": "#8F5A2A"}, "title": {"en": "Brown, Brown, I See Brown", "zh": "棕色棕色我看到棕色"}, "landscape": true, "duration": 63.192, "video": "episodes/08-brown/brown_episode8_1920x1080_web.mp4", "videoWide": "", "audio": "episodes/08-brown/song/brown_v2.mp3", "cover": "episodes/08-brown/thumbs/frame01.jpg", "poster": "episodes/08-brown/storyboard/frame01.jpg", "lyrics": [{"start": 2.0, "end": 5.9, "en": "Brown! Brown!", "zh": "棕色！"}, {"start": 6.0, "end": 14.9, "en": "Brown, brown, I see brown!", "zh": "棕色棕色，我看到棕色！"}, {"start": 15.0, "end": 23.8, "en": "Bear, bear, brown bear!", "zh": "棕色小熊，小熊！"}, {"start": 24.0, "end": 32.5, "en": "Bread, bread, brown bread!", "zh": "棕色面包，面包！"}, {"start": 32.7, "end": 41.5, "en": "Acorn, acorn, little acorn!", "zh": "棕色橡果，橡果！"}, {"start": 41.7, "end": 49.9, "en": "Brown, brown, I see brown!", "zh": "棕色棕色，我看到棕色！"}, {"start": 50.1, "end": 53.5, "en": "Hug, hug! Soft bear! What color?", "zh": ""}, {"start": 55.4, "end": 58.4, "en": "", "zh": "抱一抱！什么颜色？"}], "words": [{"en": "brown", "zh": "棕色", "ipa": "/braʊn/", "start": 2.0, "end": 14.9, "image": "episodes/08-brown/thumbs/frame02.jpg"}, {"en": "bear", "zh": "小熊", "ipa": "/ber/", "start": 15.0, "end": 23.8, "image": "episodes/08-brown/thumbs/frame03.jpg"}, {"en": "bread", "zh": "面包", "ipa": "/bred/", "start": 24.0, "end": 32.5, "image": "episodes/08-brown/thumbs/frame04.jpg"}, {"en": "acorn", "zh": "橡果", "ipa": "/ˈeɪkɔːrn/", "start": 32.7, "end": 41.5, "image": "episodes/08-brown/thumbs/frame05.jpg"}, {"en": "brown", "zh": "棕色", "ipa": "/braʊn/", "start": 41.7, "end": 49.9, "image": "episodes/08-brown/thumbs/frame02.jpg"}], "spell": [{"w": "brown", "zh": "棕色", "image": "episodes/08-brown/thumbs/frame01.jpg", "start": 6.0, "end": 14.9, "lyric": "Brown, brown, I see brown!"}, {"w": "bear", "zh": "小熊", "image": "episodes/08-brown/thumbs/frame03.jpg", "start": 15.0, "end": 23.8, "lyric": "Bear, bear, brown bear!"}, {"w": "bread", "zh": "面包", "image": "episodes/08-brown/thumbs/frame04.jpg", "start": 24.0, "end": 32.5, "lyric": "Bread, bread, brown bread!"}, {"w": "acorn", "zh": "橡果", "image": "episodes/08-brown/thumbs/frame05.jpg", "start": 32.7, "end": 41.5, "lyric": "Acorn, acorn, little acorn!"}], "game": true}, {"id": "09-black", "series": "mimi-songs", "unit": "集", "no": 9, "color": {"en": "Black", "zh": "黑色", "hex": "#222222"}, "title": {"en": "Black, Black, I See Black", "zh": "黑色黑色我看到黑色"}, "landscape": true, "duration": 55.224, "video": "episodes/09-black/black_episode9_1920x1080_web.mp4", "videoWide": "", "audio": "episodes/09-black/song/black_v2.mp3", "cover": "episodes/09-black/thumbs/frame01.jpg", "poster": "episodes/09-black/storyboard/frame01.jpg", "lyrics": [{"start": 2.0, "end": 6.9, "en": "Black! Black!", "zh": "黑色！"}, {"start": 7.0, "end": 13.1, "en": "Black, black, I see black!", "zh": "黑色黑色，我看到黑色！"}, {"start": 15.8, "end": 23.1, "en": "Puppy, puppy, black puppy!", "zh": "黑色小狗，小狗！"}, {"start": 23.3, "end": 29.8, "en": "Piano, piano, tap tap tap!", "zh": "黑色钢琴，敲一敲！"}, {"start": 30.0, "end": 37.3, "en": "Shoe, shoe, shiny shoe!", "zh": "黑色小鞋，小鞋！"}, {"start": 37.5, "end": 44.9, "en": "Black, black, I see black!", "zh": "黑色黑色，我看到黑色！"}, {"start": 45.1, "end": 48.7, "en": "Pat pat! Soft puppy! What color?", "zh": ""}, {"start": 49.0, "end": 51.8, "en": "", "zh": "摸摸看！什么颜色？"}], "words": [{"en": "black", "zh": "黑色", "ipa": "/blæk/", "start": 2.0, "end": 13.1, "image": "episodes/09-black/thumbs/frame02.jpg"}, {"en": "puppy", "zh": "小狗", "ipa": "/ˈpʌpi/", "start": 13.3, "end": 23.1, "image": "episodes/09-black/thumbs/frame03.jpg"}, {"en": "piano", "zh": "钢琴", "ipa": "/piˈænoʊ/", "start": 23.3, "end": 29.8, "image": "episodes/09-black/thumbs/frame04.jpg"}, {"en": "shoe", "zh": "小鞋", "ipa": "/ʃuː/", "start": 30.0, "end": 37.3, "image": "episodes/09-black/thumbs/frame05.jpg"}, {"en": "black", "zh": "黑色", "ipa": "/blæk/", "start": 37.5, "end": 44.9, "image": "episodes/09-black/thumbs/frame02.jpg"}], "spell": [{"w": "black", "zh": "黑色", "image": "episodes/09-black/thumbs/frame01.jpg", "start": 7.0, "end": 13.1, "lyric": "Black, black, I see black!"}, {"w": "puppy", "zh": "小狗", "image": "episodes/09-black/thumbs/frame03.jpg", "start": 13.3, "end": 23.1, "lyric": "Puppy, puppy, black puppy!"}, {"w": "piano", "zh": "钢琴", "image": "episodes/09-black/thumbs/frame04.jpg", "start": 23.3, "end": 29.8, "lyric": "Piano, piano, tap tap tap!"}, {"w": "shoe", "zh": "小鞋", "image": "episodes/09-black/thumbs/frame05.jpg", "start": 30.0, "end": 37.3, "lyric": "Shoe, shoe, shiny shoe!"}], "game": true}, {"id": "10-white", "series": "mimi-songs", "unit": "集", "no": 10, "color": {"en": "White", "zh": "白色", "hex": "#FFFFFF"}, "title": {"en": "White, White, I See White", "zh": "白色白色我看到白色"}, "landscape": true, "duration": 75.912, "video": "episodes/10-white/white_episode10_1920x1080_web.mp4", "videoWide": "", "audio": "episodes/10-white/song/white_v1.mp3", "cover": "episodes/10-white/thumbs/frame01.jpg", "poster": "episodes/10-white/storyboard/frame01.jpg", "lyrics": [{"start": 2.2, "end": 5.2, "en": "White! White!", "zh": "白色！"}, {"start": 10.1, "end": 15.7, "en": "White, white, I see white!", "zh": "白色白色，我看到白色！"}, {"start": 18.0, "end": 26.2, "en": "Bunny, bunny, white bunny!", "zh": "白色小兔，小兔！"}, {"start": 30.5, "end": 36.4, "en": "Snow, snow, soft snow!", "zh": "白色雪花，雪花！"}, {"start": 40.8, "end": 47.2, "en": "Milk, milk, sip sip sip!", "zh": "白色牛奶，喝一口！"}, {"start": 51.2, "end": 57.2, "en": "White, white, I see white!", "zh": "白色白色，我看到白色！"}, {"start": 61.4, "end": 63.9, "en": "Catch the snow! What color?", "zh": ""}, {"start": 64.5, "end": 66.6, "en": "", "zh": "接住雪！什么颜色？"}], "words": [{"en": "white", "zh": "白色", "ipa": "/waɪt/", "start": 2.2, "end": 15.7, "image": "episodes/10-white/thumbs/frame02.jpg"}, {"en": "bunny", "zh": "小兔", "ipa": "/ˈbʌni/", "start": 17.6, "end": 29.4, "image": "episodes/10-white/thumbs/frame03.jpg"}, {"en": "snow", "zh": "雪花", "ipa": "/snoʊ/", "start": 29.8, "end": 40.0, "image": "episodes/10-white/thumbs/frame04.jpg"}, {"en": "milk", "zh": "牛奶", "ipa": "/mɪlk/", "start": 40.4, "end": 50.4, "image": "episodes/10-white/thumbs/frame05.jpg"}, {"en": "white", "zh": "白色", "ipa": "/waɪt/", "start": 50.8, "end": 60.6, "image": "episodes/10-white/thumbs/frame02.jpg"}], "spell": [{"w": "white", "zh": "白色", "image": "episodes/10-white/thumbs/frame01.jpg", "start": 10.1, "end": 15.7, "lyric": "White, white, I see white!"}, {"w": "bunny", "zh": "小兔", "image": "episodes/10-white/thumbs/frame03.jpg", "start": 17.6, "end": 29.4, "lyric": "Bunny, bunny, white bunny!"}, {"w": "snow", "zh": "雪花", "image": "episodes/10-white/thumbs/frame04.jpg", "start": 29.8, "end": 40.0, "lyric": "Snow, snow, soft snow!"}, {"w": "milk", "zh": "牛奶", "image": "episodes/10-white/thumbs/frame05.jpg", "start": 40.4, "end": 50.4, "lyric": "Milk, milk, sip sip sip!"}], "game": true}, {"id": "11-gray", "series": "mimi-songs", "unit": "集", "no": 11, "color": {"en": "Gray", "zh": "灰色", "hex": "#8A8A8A"}, "title": {"en": "Gray, Gray, I See Gray", "zh": "灰色灰色我看到灰色"}, "landscape": true, "duration": 56.28, "video": "episodes/11-gray/gray_episode11_1920x1080_web.mp4", "videoWide": "", "audio": "episodes/11-gray/song/gray_v2.mp3", "cover": "episodes/11-gray/thumbs/frame01.jpg", "poster": "episodes/11-gray/storyboard/frame01.jpg", "lyrics": [{"start": 1.8, "end": 9.4, "en": "Gray, gray, I see gray!", "zh": "灰色灰色，我看到灰色！"}, {"start": 12.4, "end": 19.2, "en": "Elephant, elephant, gray elephant!", "zh": "灰色小象，小象！"}, {"start": 19.3, "end": 26.2, "en": "Cloud, cloud, rain cloud!", "zh": "灰色云朵，云朵！"}, {"start": 26.3, "end": 33.3, "en": "Mouse, mouse, little mouse!", "zh": "灰色小老鼠，小老鼠！"}, {"start": 33.4, "end": 40.7, "en": "Gray, gray, I see gray!", "zh": "灰色灰色，我看到灰色！"}, {"start": 40.8, "end": 45.5, "en": "Share the umbrella! What color?", "zh": ""}, {"start": 48.0, "end": 51.8, "en": "", "zh": "一起打伞！什么颜色？"}], "words": [{"en": "gray", "zh": "灰色", "ipa": "/ɡreɪ/", "start": 1.8, "end": 9.4, "image": "episodes/11-gray/thumbs/frame02.jpg"}, {"en": "elephant", "zh": "小象", "ipa": "/ˈelɪfənt/", "start": 12.4, "end": 19.2, "image": "episodes/11-gray/thumbs/frame03.jpg"}, {"en": "cloud", "zh": "云朵", "ipa": "/klaʊd/", "start": 19.3, "end": 26.2, "image": "episodes/11-gray/thumbs/frame04.jpg"}, {"en": "mouse", "zh": "小老鼠", "ipa": "/maʊs/", "start": 26.3, "end": 33.3, "image": "episodes/11-gray/thumbs/frame05.jpg"}, {"en": "gray", "zh": "灰色", "ipa": "/ɡreɪ/", "start": 33.4, "end": 40.7, "image": "episodes/11-gray/thumbs/frame02.jpg"}], "spell": [{"w": "gray", "zh": "灰色", "image": "episodes/11-gray/thumbs/frame01.jpg", "start": 12.4, "end": 19.2, "lyric": "Elephant, elephant, gray elephant!"}, {"w": "cloud", "zh": "云朵", "image": "episodes/11-gray/thumbs/frame04.jpg", "start": 19.3, "end": 26.2, "lyric": "Cloud, cloud, rain cloud!"}, {"w": "mouse", "zh": "小老鼠", "image": "episodes/11-gray/thumbs/frame05.jpg", "start": 26.3, "end": 33.3, "lyric": "Mouse, mouse, little mouse!"}], "game": true}, {"id": "12-review", "series": "mimi-songs", "unit": "集", "no": 12, "color": {"en": "Colors", "zh": "颜色复习", "hex": "#E8352E"}, "title": {"en": "Colors, Colors, Let's Review", "zh": "颜色颜色来复习"}, "landscape": true, "duration": 43.944, "video": "episodes/12-review/review_episode12_1920x1080_web.mp4", "videoWide": "", "audio": "episodes/12-review/song/review_v1.mp3", "cover": "episodes/12-review/thumbs/frame01.jpg", "poster": "episodes/12-review/storyboard/frame01.jpg", "lyrics": [{"start": 0.05, "end": 3.5, "en": "Red apple!", "zh": "红色，红色苹果！"}, {"start": 3.6, "end": 7.1000000000000005, "en": "Yellow banana!", "zh": "黄色，黄色香蕉！"}, {"start": 7.2, "end": 10.6, "en": "Blue blueberry!", "zh": "蓝色，蓝色蓝莓！"}, {"start": 10.7, "end": 14.0, "en": "Green frog!", "zh": "绿色，绿色青蛙！"}, {"start": 14.1, "end": 17.5, "en": "Orange pumpkin!", "zh": "橙色，橙色南瓜！"}, {"start": 17.6, "end": 20.799999999999997, "en": "Purple grape!", "zh": "紫色葡萄！"}, {"start": 20.9, "end": 23.9, "en": "Pink pig!", "zh": "粉色小猪！"}, {"start": 24.0, "end": 27.0, "en": "Brown bear!", "zh": "棕色，棕色小熊！"}, {"start": 27.1, "end": 30.2, "en": "Black puppy!", "zh": "黑色，黑色小狗！"}, {"start": 30.3, "end": 33.699999999999996, "en": "White bunny!", "zh": "白色，白色小兔！"}, {"start": 33.8, "end": 38.1, "en": "Gray elephant!", "zh": "灰色，灰色小象！"}, {"start": 38.2, "end": 43.6, "en": "What's your favorite color?", "zh": "你最喜欢什么颜色？"}], "words": [{"en": "red · apple", "zh": "红色 · 苹果", "ipa": "/red/ · /ˈæpəl/", "start": 0.05, "end": 3.5, "image": "episodes/12-review/thumbs/frame02.jpg"}, {"en": "yellow · banana", "zh": "黄色 · 香蕉", "ipa": "/ˈjeloʊ/ · /bəˈnænə/", "start": 3.6, "end": 7.1000000000000005, "image": "episodes/12-review/thumbs/frame02.jpg"}, {"en": "blue · blueberry", "zh": "蓝色 · 蓝莓", "ipa": "/bluː/ · /ˈbluːberi/", "start": 7.2, "end": 10.6, "image": "episodes/12-review/thumbs/frame03.jpg"}, {"en": "green · frog", "zh": "绿色 · 青蛙", "ipa": "/ɡriːn/ · /frɔːɡ/", "start": 10.7, "end": 14.0, "image": "episodes/12-review/thumbs/frame03.jpg"}, {"en": "orange · pumpkin", "zh": "橙色 · 南瓜", "ipa": "/ˈɔːrɪndʒ/ · /ˈpʌmpkɪn/", "start": 14.1, "end": 17.5, "image": "episodes/12-review/thumbs/frame04.jpg"}, {"en": "purple · grape", "zh": "紫色 · 葡萄", "ipa": "/ˈpɜːrpəl/ · /ɡreɪp/", "start": 17.6, "end": 20.799999999999997, "image": "episodes/12-review/thumbs/frame04.jpg"}, {"en": "pink · pig", "zh": "粉色 · 小猪", "ipa": "/pɪŋk/ · /pɪɡ/", "start": 20.9, "end": 23.9, "image": "episodes/12-review/thumbs/frame05.jpg"}, {"en": "brown · bear", "zh": "棕色 · 小熊", "ipa": "/braʊn/ · /ber/", "start": 24.0, "end": 27.0, "image": "episodes/12-review/thumbs/frame05.jpg"}, {"en": "black · puppy", "zh": "黑色 · 小狗", "ipa": "/blæk/ · /ˈpʌpi/", "start": 27.1, "end": 30.2, "image": "episodes/12-review/thumbs/frame06.jpg"}, {"en": "white · bunny", "zh": "白色 · 小兔", "ipa": "/waɪt/ · /ˈbʌni/", "start": 30.3, "end": 33.699999999999996, "image": "episodes/12-review/thumbs/frame06.jpg"}, {"en": "gray · elephant", "zh": "灰色 · 小象", "ipa": "/ɡreɪ/ · /ˈelɪfənt/", "start": 33.8, "end": 38.1, "image": "episodes/12-review/thumbs/frame07.jpg"}], "spell": [{"w": "colors", "zh": "颜色复习", "image": "episodes/12-review/thumbs/frame01.jpg", "start": 0.05, "end": 3.5, "lyric": "Red apple!"}], "game": false}, {"id": "13-mixing", "series": "mimi-songs", "unit": "集", "no": 13, "color": {"en": "Mixing", "zh": "混色", "hex": "#F08A2A"}, "title": {"en": "Mix, Mix, Mix the Paints", "zh": "搅一搅颜料搅一搅"}, "landscape": true, "duration": 52.224, "video": "episodes/13-mixing/mixing_episode13_1920x1080_web.mp4", "videoWide": "", "audio": "episodes/13-mixing/song/mixing_v2.mp3", "cover": "episodes/13-mixing/thumbs/frame01.jpg", "poster": "episodes/13-mixing/storyboard/frame01.jpg", "lyrics": [{"start": 4.6, "end": 12.4, "en": "Mix, mix, mix the paints!", "zh": "搅一搅，颜料搅一搅！"}, {"start": 12.5, "end": 22.1, "en": "Red and yellow, mix mix mix! Orange!", "zh": "红色黄色，搅一搅！橙色！"}, {"start": 22.2, "end": 33.6, "en": "Blue and yellow, mix mix mix! Green!", "zh": "蓝色黄色，搅一搅！绿色！"}, {"start": 33.7, "end": 44.4, "en": "Red and blue, mix mix mix! Purple!", "zh": "红色蓝色，搅一搅！紫色！"}, {"start": 44.6, "end": 48.2, "en": "Guess the color! What will it be?", "zh": ""}, {"start": 48.4, "end": 52.0, "en": "", "zh": "猜一猜！会是什么颜色？"}], "words": [{"en": "mix", "zh": "搅一搅", "ipa": "/mɪks/", "start": 4.6, "end": 12.4, "image": "episodes/13-mixing/thumbs/frame02.jpg"}, {"en": "red + yellow = orange", "zh": "红色 + 黄色 = 橙色", "ipa": "", "start": 12.5, "end": 22.1, "image": "episodes/13-mixing/thumbs/frame03.jpg"}, {"en": "blue + yellow = green", "zh": "蓝色 + 黄色 = 绿色", "ipa": "", "start": 22.2, "end": 33.6, "image": "episodes/13-mixing/thumbs/frame04.jpg"}, {"en": "red + blue = purple", "zh": "红色 + 蓝色 = 紫色", "ipa": "", "start": 33.7, "end": 44.4, "image": "episodes/13-mixing/thumbs/frame05.jpg"}], "spell": [{"w": "mixing", "zh": "混色", "image": "episodes/13-mixing/thumbs/frame01.jpg", "start": 4.6, "end": 12.4, "lyric": "Mix, mix, mix the paints!"}, {"w": "mix", "zh": "搅一搅", "image": "episodes/13-mixing/thumbs/frame02.jpg", "start": 4.6, "end": 12.4, "lyric": "Mix, mix, mix the paints!"}], "game": false}, {"id": "wanzhuan-secai-01", "series": "wanzhuan-secai", "unit": "课", "no": 1, "color": {"en": "Red", "zh": "", "hex": "#E8352E"}, "title": {"en": "", "zh": "红色遇见黄色"}, "landscape": false, "duration": 106.3, "video": "series/wanzhuan-secai/01/lesson-01.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/01/cover.jpg", "poster": "series/wanzhuan-secai/01/cover.jpg", "release": "https://github.com/pomosherry-hue/kids-color/releases/download/v0.1.0/lesson-01.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-02", "series": "wanzhuan-secai", "unit": "课", "no": 2, "color": {"en": "Yellow", "zh": "", "hex": "#E0A800"}, "title": {"en": "", "zh": "黄色遇见蓝色"}, "landscape": false, "duration": 256.0, "video": "series/wanzhuan-secai/02/lesson-02.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/02/cover.jpg", "poster": "series/wanzhuan-secai/02/cover.jpg", "release": "https://github.com/pomosherry-hue/kids-color/releases/download/v0.2.0/lesson-02.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-03", "series": "wanzhuan-secai", "unit": "课", "no": 3, "color": {"en": "Red", "zh": "", "hex": "#E8352E"}, "title": {"en": "", "zh": "红色遇见蓝色"}, "landscape": false, "duration": 306.1, "video": "series/wanzhuan-secai/03/lesson-03.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/03/cover.jpg", "poster": "series/wanzhuan-secai/03/cover.jpg", "release": "https://raw.githubusercontent.com/pomosherry-hue/kids-color/33d97caf003665a91be681d1c6b1c8984fdfbfca/lesson-03.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-04", "series": "wanzhuan-secai", "unit": "课", "no": 4, "color": {"en": "Orange", "zh": "", "hex": "#F07B1F"}, "title": {"en": "", "zh": "谁能调出更多橙色"}, "landscape": false, "duration": 212.1, "video": "series/wanzhuan-secai/04/lesson-04.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/04/cover.jpg", "poster": "series/wanzhuan-secai/04/cover.jpg", "release": "https://raw.githubusercontent.com/pomosherry-hue/kids-color/33d97caf003665a91be681d1c6b1c8984fdfbfca/lesson-04.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-05", "series": "wanzhuan-secai", "unit": "课", "no": 5, "color": {"en": "Green", "zh": "", "hex": "#3BAA5C"}, "title": {"en": "", "zh": "绿色是怎么来的"}, "landscape": false, "duration": 302.8, "video": "series/wanzhuan-secai/05/lesson-05.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/05/cover.jpg", "poster": "series/wanzhuan-secai/05/cover.jpg", "release": "https://github.com/pomosherry-hue/kids-color/releases/download/v0.5.0/lesson-05.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-06", "series": "wanzhuan-secai", "unit": "课", "no": 6, "color": {"en": "Blue", "zh": "", "hex": "#2F7DE1"}, "title": {"en": "", "zh": "蓝色的世界"}, "landscape": false, "duration": 182.2, "video": "series/wanzhuan-secai/06/lesson-06.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/06/cover.jpg", "poster": "series/wanzhuan-secai/06/cover.jpg", "release": "https://github.com/pomosherry-hue/kids-color/releases/download/v0.6.0/lesson-06.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-07", "series": "wanzhuan-secai", "unit": "课", "no": 7, "color": {"en": "Brown", "zh": "", "hex": "#8B5A2B"}, "title": {"en": "", "zh": "棕色不是一种新颜色"}, "landscape": false, "duration": 313.8, "video": "series/wanzhuan-secai/07/lesson-07.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/07/cover.jpg", "poster": "series/wanzhuan-secai/07/cover.jpg", "release": "https://raw.githubusercontent.com/pomosherry-hue/kids-color/33d97caf003665a91be681d1c6b1c8984fdfbfca/lesson-07.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-08", "series": "wanzhuan-secai", "unit": "课", "no": 8, "color": {"en": "Black", "zh": "", "hex": "#3B2A1A"}, "title": {"en": "", "zh": "黑色加进去会怎样"}, "landscape": false, "duration": 233.0, "video": "series/wanzhuan-secai/08/lesson-08.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/08/cover.jpg", "poster": "series/wanzhuan-secai/08/cover.jpg", "release": "https://raw.githubusercontent.com/pomosherry-hue/kids-color/33d97caf003665a91be681d1c6b1c8984fdfbfca/lesson-08.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-09", "series": "wanzhuan-secai", "unit": "课", "no": 9, "color": {"en": "White", "zh": "", "hex": "#B9B2A6"}, "title": {"en": "", "zh": "白色加进去会怎样"}, "landscape": false, "duration": 333.3, "video": "series/wanzhuan-secai/09/lesson-09.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/09/cover.jpg", "poster": "series/wanzhuan-secai/09/cover.jpg", "release": "https://github.com/pomosherry-hue/kids-color/releases/download/v0.9.0/lesson-09.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-10", "series": "wanzhuan-secai", "unit": "课", "no": 10, "color": {"en": "Red", "zh": "", "hex": "#E8352E"}, "title": {"en": "", "zh": "同样的红，为什么不一样"}, "landscape": false, "duration": 262.6, "video": "series/wanzhuan-secai/10/lesson-10.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/10/cover.jpg", "poster": "series/wanzhuan-secai/10/cover.jpg", "release": "https://github.com/pomosherry-hue/kids-color/releases/download/v0.10.0/lesson-10.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-11", "series": "wanzhuan-secai", "unit": "课", "no": 11, "color": {"en": "Colors", "zh": "", "hex": "#F07B1F"}, "title": {"en": "", "zh": "调出属于自己的颜色"}, "landscape": false, "duration": 267.9, "video": "series/wanzhuan-secai/11/lesson-11.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/11/cover.jpg", "poster": "series/wanzhuan-secai/11/cover.jpg", "release": "https://github.com/pomosherry-hue/kids-color/releases/download/v0.11.0/lesson-11.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-12", "series": "wanzhuan-secai", "unit": "课", "no": 12, "color": {"en": "Colors", "zh": "", "hex": "#F07B1F"}, "title": {"en": "", "zh": "把颜色从亮排到暗"}, "landscape": false, "duration": 306.6, "video": "series/wanzhuan-secai/12/lesson-12.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/12/cover.jpg", "poster": "series/wanzhuan-secai/12/cover.jpg", "release": "https://github.com/pomosherry-hue/kids-color/releases/download/v0.12.0/lesson-12.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-13", "series": "wanzhuan-secai", "unit": "课", "no": 13, "color": {"en": "White", "zh": "", "hex": "#B9B2A6"}, "title": {"en": "", "zh": "阳光下的白墙"}, "landscape": false, "duration": 410.3, "video": "series/wanzhuan-secai/13/lesson-13.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/13/cover.jpg", "poster": "series/wanzhuan-secai/13/cover.jpg", "release": "https://github.com/pomosherry-hue/kids-color/releases/download/v0.13.0/lesson-13.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-14", "series": "wanzhuan-secai", "unit": "课", "no": 14, "color": {"en": "Gray", "zh": "", "hex": "#8E8A84"}, "title": {"en": "", "zh": "影子是什么颜色"}, "landscape": false, "duration": 276.1, "video": "series/wanzhuan-secai/14/lesson-14.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/14/cover.jpg", "poster": "series/wanzhuan-secai/14/cover.jpg", "release": "https://github.com/pomosherry-hue/kids-color/releases/download/v0.14.0/lesson-14.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-15", "series": "wanzhuan-secai", "unit": "课", "no": 15, "color": {"en": "Gray", "zh": "", "hex": "#8E8A84"}, "title": {"en": "", "zh": "影子的边缘"}, "landscape": false, "duration": 263.4, "video": "series/wanzhuan-secai/15/lesson-15.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/15/cover.jpg", "poster": "series/wanzhuan-secai/15/cover.jpg", "release": "https://github.com/pomosherry-hue/kids-color/releases/download/v0.15.0/lesson-15.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-16", "series": "wanzhuan-secai", "unit": "课", "no": 16, "color": {"en": "Gray", "zh": "", "hex": "#8E8A84"}, "title": {"en": "", "zh": "鲜艳和发灰"}, "landscape": false, "duration": 322.5, "video": "series/wanzhuan-secai/16/lesson-16.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/16/cover.jpg", "poster": "series/wanzhuan-secai/16/cover.jpg", "release": "https://github.com/pomosherry-hue/kids-color/releases/download/v0.16.0/lesson-16.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-17", "series": "wanzhuan-secai", "unit": "课", "no": 17, "color": {"en": "Blue", "zh": "", "hex": "#2F7DE1"}, "title": {"en": "", "zh": "暖色和冷色"}, "landscape": false, "duration": 271.2, "video": "series/wanzhuan-secai/17/lesson-17.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/17/cover.jpg", "poster": "series/wanzhuan-secai/17/cover.jpg", "release": "https://github.com/pomosherry-hue/kids-color/releases/download/v0.17.0/lesson-17.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-18", "series": "wanzhuan-secai", "unit": "课", "no": 18, "color": {"en": "Blue", "zh": "", "hex": "#2F7DE1"}, "title": {"en": "", "zh": "远山为什么发蓝"}, "landscape": false, "duration": 331.5, "video": "series/wanzhuan-secai/18/lesson-18.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/18/cover.jpg", "poster": "series/wanzhuan-secai/18/cover.jpg", "release": "https://github.com/pomosherry-hue/kids-color/releases/download/v0.18.0/lesson-18.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-19", "series": "wanzhuan-secai", "unit": "课", "no": 19, "color": {"en": "Colors", "zh": "", "hex": "#F07B1F"}, "title": {"en": "", "zh": "旧衣服的颜色"}, "landscape": false, "duration": 308.6, "video": "series/wanzhuan-secai/19/lesson-19.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/19/cover.jpg", "poster": "series/wanzhuan-secai/19/cover.jpg", "release": "https://github.com/pomosherry-hue/kids-color/releases/download/v0.19.0/lesson-19.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-20", "series": "wanzhuan-secai", "unit": "课", "no": 20, "color": {"en": "Colors", "zh": "", "hex": "#F07B1F"}, "title": {"en": "", "zh": "找出最鲜的那一块"}, "landscape": false, "duration": 251.5, "video": "series/wanzhuan-secai/20/lesson-20.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/20/cover.jpg", "poster": "series/wanzhuan-secai/20/cover.jpg", "release": "https://github.com/pomosherry-hue/kids-color/releases/download/v0.20.0/lesson-20.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-21", "series": "wanzhuan-secai", "unit": "课", "no": 21, "color": {"en": "Green", "zh": "", "hex": "#3BAA5C"}, "title": {"en": "", "zh": "两种不同的绿色"}, "landscape": false, "duration": 329.8, "video": "series/wanzhuan-secai/21/lesson-21.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/21/cover.jpg", "poster": "series/wanzhuan-secai/21/cover.jpg", "release": "https://raw.githubusercontent.com/pomosherry-hue/kids-color/33d97caf003665a91be681d1c6b1c8984fdfbfca/lesson-21.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-22", "series": "wanzhuan-secai", "unit": "课", "no": 22, "color": {"en": "Yellow", "zh": "", "hex": "#E0A800"}, "title": {"en": "", "zh": "阳光色和阴影色"}, "landscape": false, "duration": 306.0, "video": "series/wanzhuan-secai/22/lesson-22.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/22/cover.jpg", "poster": "series/wanzhuan-secai/22/cover.jpg", "release": "https://raw.githubusercontent.com/pomosherry-hue/kids-color/33d97caf003665a91be681d1c6b1c8984fdfbfca/lesson-22.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-23", "series": "wanzhuan-secai", "unit": "课", "no": 23, "color": {"en": "Green", "zh": "", "hex": "#3BAA5C"}, "title": {"en": "", "zh": "同样的绿，冷还是暖"}, "landscape": false, "duration": 312.2, "video": "series/wanzhuan-secai/23/lesson-23.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/23/cover.jpg", "poster": "series/wanzhuan-secai/23/cover.jpg", "release": "https://github.com/pomosherry-hue/kids-color/releases/download/v0.23.0/lesson-23.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-24", "series": "wanzhuan-secai", "unit": "课", "no": 24, "color": {"en": "Orange", "zh": "", "hex": "#F07B1F"}, "title": {"en": "", "zh": "给房间找一个暖色"}, "landscape": false, "duration": 303.6, "video": "series/wanzhuan-secai/24/lesson-24.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/24/cover.jpg", "poster": "series/wanzhuan-secai/24/cover.jpg", "release": "https://github.com/pomosherry-hue/kids-color/releases/download/v0.24.0/lesson-24.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-25", "series": "wanzhuan-secai", "unit": "课", "no": 25, "color": {"en": "Blue", "zh": "", "hex": "#2F7DE1"}, "title": {"en": "", "zh": "给天空找一个冷色"}, "landscape": false, "duration": 303.2, "video": "series/wanzhuan-secai/25/lesson-25.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/25/cover.jpg", "poster": "series/wanzhuan-secai/25/cover.jpg", "release": "https://github.com/pomosherry-hue/kids-color/releases/download/v0.25.0/lesson-25.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-26", "series": "wanzhuan-secai", "unit": "课", "no": 26, "color": {"en": "Colors", "zh": "", "hex": "#F07B1F"}, "title": {"en": "", "zh": "颜色会骗人"}, "landscape": false, "duration": 296.7, "video": "series/wanzhuan-secai/26/lesson-26.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/26/cover.jpg", "poster": "series/wanzhuan-secai/26/cover.jpg", "release": "https://github.com/pomosherry-hue/kids-color/releases/download/v0.26.0/lesson-26.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-27", "series": "wanzhuan-secai", "unit": "课", "no": 27, "color": {"en": "Colors", "zh": "", "hex": "#F07B1F"}, "title": {"en": "", "zh": "背景一换，颜色就变"}, "landscape": false, "duration": 335.2, "video": "series/wanzhuan-secai/27/lesson-27.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/27/cover.jpg", "poster": "series/wanzhuan-secai/27/cover.jpg", "release": "https://raw.githubusercontent.com/pomosherry-hue/kids-color/33d97caf003665a91be681d1c6b1c8984fdfbfca/lesson-27.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-28", "series": "wanzhuan-secai", "unit": "课", "no": 28, "color": {"en": "Red", "zh": "", "hex": "#E8352E"}, "title": {"en": "", "zh": "找出三种不一样的红"}, "landscape": false, "duration": 329.9, "video": "series/wanzhuan-secai/28/lesson-28.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/28/cover.jpg", "poster": "series/wanzhuan-secai/28/cover.jpg", "release": "https://github.com/pomosherry-hue/kids-color/releases/download/v0.28.0/lesson-28.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-29", "series": "wanzhuan-secai", "unit": "课", "no": 29, "color": {"en": "Colors", "zh": "", "hex": "#F07B1F"}, "title": {"en": "", "zh": "窗外出门看颜色"}, "landscape": false, "duration": 317.6, "video": "series/wanzhuan-secai/29/lesson-29.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/29/cover.jpg", "poster": "series/wanzhuan-secai/29/cover.jpg", "release": "https://github.com/pomosherry-hue/kids-color/releases/download/v0.29.0/lesson-29.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-30", "series": "wanzhuan-secai", "unit": "课", "no": 30, "color": {"en": "Red", "zh": "", "hex": "#E8352E"}, "title": {"en": "", "zh": "三种颜色画苹果"}, "landscape": false, "duration": 302.4, "video": "series/wanzhuan-secai/30/lesson-30.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/30/cover.jpg", "poster": "series/wanzhuan-secai/30/cover.jpg", "release": "https://github.com/pomosherry-hue/kids-color/releases/download/v0.30.0/lesson-30.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-31", "series": "wanzhuan-secai", "unit": "课", "no": 31, "color": {"en": "Blue", "zh": "", "hex": "#2F7DE1"}, "title": {"en": "", "zh": "调一盘今天的天空"}, "landscape": false, "duration": 303.6, "video": "series/wanzhuan-secai/31/lesson-31.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/31/cover.jpg", "poster": "series/wanzhuan-secai/31/cover.jpg", "release": "https://github.com/pomosherry-hue/kids-color/releases/download/v0.31.0/lesson-31.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-32", "series": "wanzhuan-secai", "unit": "课", "no": 32, "color": {"en": "Brown", "zh": "", "hex": "#8B5A2B"}, "title": {"en": "", "zh": "调一盘今天的土地"}, "landscape": false, "duration": 318.6, "video": "series/wanzhuan-secai/32/lesson-32.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/32/cover.jpg", "poster": "series/wanzhuan-secai/32/cover.jpg", "release": "https://raw.githubusercontent.com/pomosherry-hue/kids-color/33d97caf003665a91be681d1c6b1c8984fdfbfca/lesson-32.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-33", "series": "wanzhuan-secai", "unit": "课", "no": 33, "color": {"en": "Colors", "zh": "", "hex": "#F07B1F"}, "title": {"en": "", "zh": "给家人画一张色卡"}, "landscape": false, "duration": 308.0, "video": "series/wanzhuan-secai/33/lesson-33.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/33/cover.jpg", "poster": "series/wanzhuan-secai/33/cover.jpg", "release": "https://github.com/pomosherry-hue/kids-color/releases/download/v0.33.0/lesson-33.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-34", "series": "wanzhuan-secai", "unit": "课", "no": 34, "color": {"en": "Colors", "zh": "", "hex": "#F07B1F"}, "title": {"en": "", "zh": "颜色小词典"}, "landscape": false, "duration": 281.9, "video": "series/wanzhuan-secai/34/lesson-34.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/34/cover.jpg", "poster": "series/wanzhuan-secai/34/cover.jpg", "release": "https://github.com/pomosherry-hue/kids-color/releases/download/v0.34.0/lesson-34.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-35", "series": "wanzhuan-secai", "unit": "课", "no": 35, "color": {"en": "Colors", "zh": "", "hex": "#F07B1F"}, "title": {"en": "", "zh": "我和颜色的一天"}, "landscape": false, "duration": 306.2, "video": "series/wanzhuan-secai/35/lesson-35.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/35/cover.jpg", "poster": "series/wanzhuan-secai/35/cover.jpg", "release": "https://github.com/pomosherry-hue/kids-color/releases/download/v0.35.0/lesson-35.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "wanzhuan-secai-36", "series": "wanzhuan-secai", "unit": "课", "no": 36, "color": {"en": "Colors", "zh": "", "hex": "#F07B1F"}, "title": {"en": "", "zh": "我的色彩小画展"}, "landscape": false, "duration": 290.2, "video": "series/wanzhuan-secai/36/lesson-36.mp4", "videoWide": "", "audio": "", "cover": "series/wanzhuan-secai/36/cover.jpg", "poster": "series/wanzhuan-secai/36/cover.jpg", "release": "https://github.com/pomosherry-hue/kids-color/releases/download/v0.36.0/lesson-36.mp4", "lyrics": [], "words": [], "spell": [], "game": false}, {"id": "coco-01", "series": "coco-chameleon", "unit": "集", "no": 1, "color": {"en": "Colors", "zh": "变色", "hex": "#8CC63F"}, "title": {"en": "Coco Can Change!", "zh": "Coco 会变色！"}, "landscape": true, "duration": 112.032, "video": "", "videoWide": "", "audio": "series/coco-chameleon/01-coco-changes/song/song_coco01_v7.mp3", "cover": "series/coco-chameleon/01-coco-changes/images/cover.jpg", "poster": "series/coco-chameleon/01-coco-changes/images/cover.jpg", "lyrics": [{"start": 8.5, "end": 12.9, "en": "Hi! I'm Coco!", "zh": "你好！我是 Coco！"}, {"start": 13.1, "end": 16.8, "en": "Coco is green!", "zh": "Coco 是绿色的！"}, {"start": 16.9, "end": 24.2, "en": "Change, change, Coco can change!", "zh": "变呀变，Coco 会变色！"}, {"start": 24.2, "end": 28.6, "en": "What color now?", "zh": "现在是什么颜色？"}, {"start": 29.2, "end": 37.0, "en": "Coco on the apple, Coco is red!", "zh": "Coco 爬上苹果，Coco 是红色的！"}, {"start": 37.0, "end": 41.1, "en": "Is Coco blue?", "zh": "Coco 是蓝色吗？"}, {"start": 41.1, "end": 49.3, "en": "No, no! Coco is red!", "zh": "不是！是红色！"}, {"start": 49.3, "end": 56.4, "en": "Change, change, Coco can change!", "zh": "变呀变，Coco 会变色！"}, {"start": 57.1, "end": 61.5, "en": "What color now?", "zh": "现在是什么颜色？"}, {"start": 61.5, "end": 69.4, "en": "Coco on the banana, Coco is yellow!", "zh": "Coco 爬上香蕉，Coco 是黄色的！"}, {"start": 69.4, "end": 73.4, "en": "Is Coco red?", "zh": "Coco 是红色吗？"}, {"start": 73.4, "end": 81.0, "en": "No, no! Coco is yellow!", "zh": "不是！是黄色！"}, {"start": 81.0, "end": 88.5, "en": "Change, change, Coco can change!", "zh": "变呀变，Coco 会变色！"}, {"start": 89.0, "end": 93.6, "en": "What color now?", "zh": "现在是什么颜色？"}, {"start": 93.8, "end": 101.6, "en": "Back on the leaf, Coco is green again!", "zh": "回到叶子上，Coco 又是绿色的！"}, {"start": 101.7, "end": 106.8, "en": "What color is Coco?", "zh": "Coco 是什么颜色？"}, {"start": 107.8, "end": 110.5, "en": "GREEN!", "zh": "绿色！"}], "words": [{"en": "red", "zh": "红色", "ipa": "/red/", "start": 29.2, "end": 61.4, "image": "series/coco-chameleon/01-coco-changes/images/card-red.jpg"}, {"en": "apple", "zh": "苹果", "ipa": "/ˈæp.əl/", "start": 29.2, "end": 37.0, "image": "series/coco-chameleon/01-coco-changes/images/word-apple.jpg", "color": {"en": "Red", "zh": "红色", "hex": "#E8352E"}}, {"en": "yellow", "zh": "黄色", "ipa": "/ˈjeloʊ/", "start": 61.5, "end": 93.7, "image": "series/coco-chameleon/01-coco-changes/images/card-yellow.jpg"}, {"en": "banana", "zh": "香蕉", "ipa": "/bəˈnænə/", "start": 61.5, "end": 69.4, "image": "series/coco-chameleon/01-coco-changes/images/word-banana.jpg", "color": {"en": "Yellow", "zh": "黄色", "hex": "#F5C518"}}, {"en": "green", "zh": "绿色", "ipa": "/ɡriːn/", "start": 93.8, "end": 101.7, "image": "series/coco-chameleon/01-coco-changes/images/card-green.jpg"}], "spell": [{"w": "red", "zh": "红色", "image": "series/coco-chameleon/01-coco-changes/images/card-red.jpg", "start": 29.2, "end": 61.4, "lyric": "Coco on the apple, Coco is red!"}, {"w": "apple", "zh": "苹果", "image": "series/coco-chameleon/01-coco-changes/images/word-apple.jpg", "start": 29.2, "end": 37.0, "lyric": "Coco on the apple, Coco is red!"}, {"w": "yellow", "zh": "黄色", "image": "series/coco-chameleon/01-coco-changes/images/card-yellow.jpg", "start": 61.5, "end": 93.7, "lyric": "Coco on the banana, Coco is yellow!"}, {"w": "banana", "zh": "香蕉", "image": "series/coco-chameleon/01-coco-changes/images/word-banana.jpg", "start": 61.5, "end": 69.4, "lyric": "Coco on the banana, Coco is yellow!"}, {"w": "green", "zh": "绿色", "image": "series/coco-chameleon/01-coco-changes/images/card-green.jpg", "start": 93.8, "end": 101.7, "lyric": "Back on the leaf, Coco is green again!"}], "game": true}, {"id": "coco-02", "series": "coco-chameleon", "unit": "集", "no": 2, "color": {"en": "Garden", "zh": "花园", "hex": "#F08A2A"}, "title": {"en": "Coco in the Garden!", "zh": "Coco 在花园！"}, "landscape": true, "duration": 115.584, "video": "", "videoWide": "", "audio": "series/coco-chameleon/02-garden/song/song_coco02.mp3", "cover": "series/coco-chameleon/02-garden/images/cover.jpg", "poster": "series/coco-chameleon/02-garden/images/cover.jpg", "lyrics": [{"start": 6.2, "end": 9.9, "en": "Hi! I'm Coco!", "zh": "你好！我是 Coco！"}, {"start": 10.2, "end": 20.1, "en": "In the garden, Coco is green!", "zh": "在花园里，Coco 是绿色的！"}, {"start": 20.1, "end": 26.3, "en": "Look, look, in the garden!", "zh": "看一看，在花园里！"}, {"start": 26.3, "end": 30.0, "en": "What color now?", "zh": "现在是什么颜色？"}, {"start": 32.7, "end": 39.8, "en": "Coco on the butterfly, Coco is orange!", "zh": "Coco 碰到蝴蝶，Coco 是橙色的！"}, {"start": 39.8, "end": 43.2, "en": "Is Coco purple?", "zh": "Coco 是紫色吗？"}, {"start": 43.2, "end": 49.0, "en": "No, no! Coco is orange!", "zh": "不是！是橙色！"}, {"start": 49.0, "end": 55.9, "en": "Look, look, in the garden!", "zh": "看一看，在花园里！"}, {"start": 55.9, "end": 60.0, "en": "What color now?", "zh": "现在是什么颜色？"}, {"start": 62.4, "end": 69.4, "en": "Coco on the plum, Coco is purple!", "zh": "Coco 爬上李子，Coco 是紫色的！"}, {"start": 69.4, "end": 72.8, "en": "Is Coco orange?", "zh": "Coco 是橙色吗？"}, {"start": 72.8, "end": 79.0, "en": "No, no! Coco is purple!", "zh": "不是！是紫色！"}, {"start": 79.0, "end": 85.4, "en": "Look, look, in the garden!", "zh": "看一看，在花园里！"}, {"start": 85.4, "end": 89.6, "en": "What color now?", "zh": "现在是什么颜色？"}, {"start": 92.0, "end": 101.3, "en": "Back on the leaf, Coco is green again!", "zh": "回到叶子上，Coco 又是绿色的！"}, {"start": 101.3, "end": 106.1, "en": "What color is Coco?", "zh": "Coco 是什么颜色？"}, {"start": 106.1, "end": 108.9, "en": "GREEN!", "zh": "绿色！"}, {"start": 112.0, "end": 114.7, "en": "GREEN!", "zh": "绿色！"}], "words": [{"en": "orange", "zh": "橙色", "ipa": "/ˈɔːr.ɪndʒ/", "start": 32.7, "end": 62.4, "image": "series/coco-chameleon/02-garden/images/card-orange.jpg"}, {"en": "butterfly", "zh": "蝴蝶", "ipa": "/ˈbʌt.ər.flaɪ/", "start": 32.7, "end": 39.8, "image": "series/coco-chameleon/02-garden/images/word-butterfly.jpg", "color": {"en": "Orange", "zh": "橙色", "hex": "#F08A2A"}}, {"en": "purple", "zh": "紫色", "ipa": "/ˈpɜːr.pəl/", "start": 62.4, "end": 92.0, "image": "series/coco-chameleon/02-garden/images/card-purple.jpg"}, {"en": "plum", "zh": "李子", "ipa": "/plʌm/", "start": 62.4, "end": 69.4, "image": "series/coco-chameleon/02-garden/images/word-plum.jpg", "color": {"en": "Purple", "zh": "紫色", "hex": "#8A5BB8"}}, {"en": "green", "zh": "绿色", "ipa": "/ɡriːn/", "start": 92.0, "end": 101.3, "image": "series/coco-chameleon/02-garden/images/card-green.jpg"}], "spell": [{"w": "orange", "zh": "橙色", "image": "series/coco-chameleon/02-garden/images/card-orange.jpg", "start": 32.7, "end": 62.4, "lyric": "Coco on the butterfly, Coco is orange!"}, {"w": "purple", "zh": "紫色", "image": "series/coco-chameleon/02-garden/images/card-purple.jpg", "start": 62.4, "end": 92.0, "lyric": "Coco on the plum, Coco is purple!"}, {"w": "plum", "zh": "李子", "image": "series/coco-chameleon/02-garden/images/word-plum.jpg", "start": 62.4, "end": 69.4, "lyric": "Coco on the plum, Coco is purple!"}, {"w": "green", "zh": "绿色", "image": "series/coco-chameleon/02-garden/images/card-green.jpg", "start": 92.0, "end": 101.3, "lyric": "Back on the leaf, Coco is green again!"}], "game": true}, {"id": "coco-03", "series": "coco-chameleon", "unit": "集", "no": 3, "color": {"en": "Brown or Gray", "zh": "棕和灰", "hex": "#8B5A2B"}, "title": {"en": "Brown or Gray?", "zh": "棕色还是灰色？"}, "landscape": true, "duration": 76.4, "video": "", "videoWide": "", "audio": "series/coco-chameleon/03-brown-or-gray/song/song_coco03.mp3", "cover": "series/coco-chameleon/03-brown-or-gray/images/cover.jpg", "poster": "series/coco-chameleon/03-brown-or-gray/images/cover.jpg", "lyrics": [{"start": 1.8, "end": 10.2, "en": "Brown or gray? Brown or gray?", "zh": "棕色还是灰色？"}, {"start": 10.2, "end": 18.0, "en": "Brown bear, brown bear, grr-grr!", "zh": "棕熊，棕熊，嗷嗷！"}, {"start": 18.0, "end": 22.0, "en": "Coco is brown!", "zh": "Coco 是棕色！"}, {"start": 22.0, "end": 26.1, "en": "Is Coco gray?", "zh": "Coco 是灰色吗？"}, {"start": 26.1, "end": 30.2, "en": "No! Brown!", "zh": "不是！棕色！"}, {"start": 30.2, "end": 38.1, "en": "Brown or gray? Brown or gray?", "zh": "棕色还是灰色？"}, {"start": 38.1, "end": 46.2, "en": "Gray elephant, gray elephant, to-roo!", "zh": "灰小象，灰小象，嘟——！"}, {"start": 46.2, "end": 50.2, "en": "Coco is gray!", "zh": "Coco 是灰色！"}, {"start": 50.2, "end": 54.2, "en": "Is Coco brown?", "zh": "Coco 是棕色吗？"}, {"start": 54.2, "end": 58.2, "en": "No! Gray!", "zh": "不是！灰色！"}, {"start": 58.2, "end": 66.0, "en": "Brown or gray? Brown or gray?", "zh": "棕色还是灰色？"}, {"start": 67.8, "end": 74.0, "en": "What color is Coco?", "zh": "Coco 是什么颜色？"}], "words": [{"en": "bear", "zh": "熊", "ipa": "/ber/", "start": 10.2, "end": 18.0, "image": "series/coco-chameleon/03-brown-or-gray/images/word-bear.jpg", "color": {"en": "Brown", "zh": "棕色", "hex": "#8B5A2B"}}, {"en": "brown", "zh": "棕色", "ipa": "/braʊn/", "start": 18.0, "end": 38.1, "image": "series/coco-chameleon/03-brown-or-gray/images/card-brown.jpg"}, {"en": "elephant", "zh": "大象", "ipa": "/ˈel.ɪ.fənt/", "start": 38.1, "end": 46.2, "image": "series/coco-chameleon/03-brown-or-gray/images/word-elephant.jpg", "color": {"en": "Gray", "zh": "灰色", "hex": "#9E9E9E"}}, {"en": "gray", "zh": "灰色", "ipa": "/ɡreɪ/", "start": 46.2, "end": 67.8, "image": "series/coco-chameleon/03-brown-or-gray/images/card-gray.jpg"}], "spell": [{"w": "bear", "zh": "熊", "image": "series/coco-chameleon/03-brown-or-gray/images/word-bear.jpg", "start": 10.2, "end": 18.0, "lyric": "Brown bear, brown bear, grr-grr!"}, {"w": "brown", "zh": "棕色", "image": "series/coco-chameleon/03-brown-or-gray/images/card-brown.jpg", "start": 18.0, "end": 38.1, "lyric": "Coco is brown!"}, {"w": "gray", "zh": "灰色", "image": "series/coco-chameleon/03-brown-or-gray/images/card-gray.jpg", "start": 46.2, "end": 67.8, "lyric": "Coco is gray!"}], "game": true}, {"id": "coco-04", "series": "coco-chameleon", "unit": "集", "no": 4, "color": {"en": "Light and Dark Blue", "zh": "浅蓝和深蓝", "hex": "#1B3F8B"}, "title": {"en": "Light Blue or Dark Blue?", "zh": "浅蓝还是深蓝？"}, "landscape": true, "duration": 98.6, "video": "", "videoWide": "", "audio": "series/coco-chameleon/04-light-dark-blue/song/song_coco04.mp3", "cover": "series/coco-chameleon/04-light-dark-blue/images/cover.jpg", "poster": "series/coco-chameleon/04-light-dark-blue/images/cover.jpg", "lyrics": [{"start": 1.8, "end": 15.7, "en": "Light blue or dark blue? Light blue or dark blue?", "zh": "浅蓝还是深蓝？"}, {"start": 15.7, "end": 22.6, "en": "Light blue sky, light blue sky, whoosh-whoosh!", "zh": "浅蓝天空，浅蓝天空，呼——！"}, {"start": 22.6, "end": 26.4, "en": "Coco is light blue!", "zh": "Coco 是浅蓝！"}, {"start": 26.4, "end": 30.4, "en": "Is Coco dark blue?", "zh": "Coco 是深蓝吗？"}, {"start": 30.4, "end": 37.3, "en": "No! Light blue!", "zh": "不是！浅蓝！"}, {"start": 37.3, "end": 51.2, "en": "Light blue or dark blue? Light blue or dark blue?", "zh": "浅蓝还是深蓝？"}, {"start": 51.2, "end": 58.4, "en": "Dark blue ocean, dark blue ocean, splash-splash!", "zh": "深蓝大海，深蓝大海，哗哗！"}, {"start": 58.4, "end": 61.9, "en": "Coco is dark blue!", "zh": "Coco 是深蓝！"}, {"start": 61.9, "end": 65.8, "en": "Is Coco light blue?", "zh": "Coco 是浅蓝吗？"}, {"start": 65.8, "end": 72.4, "en": "No! Dark blue!", "zh": "不是！深蓝！"}, {"start": 72.4, "end": 85.9, "en": "Light blue or dark blue? Light blue or dark blue?", "zh": "浅蓝还是深蓝？"}, {"start": 86.5, "end": 95.3, "en": "Light blue or dark blue?", "zh": "浅蓝还是深蓝？"}], "words": [{"en": "sky", "zh": "天空", "ipa": "/skaɪ/", "start": 15.7, "end": 22.6, "image": "series/coco-chameleon/04-light-dark-blue/images/word-sky.jpg", "color": {"en": "Light blue", "zh": "浅蓝", "hex": "#A9D3F5"}}, {"en": "light blue", "zh": "浅蓝", "ipa": "/laɪt bluː/", "start": 22.6, "end": 51.2, "image": "series/coco-chameleon/04-light-dark-blue/images/card-light-blue.jpg"}, {"en": "ocean", "zh": "大海", "ipa": "/ˈoʊ.ʃən/", "start": 51.2, "end": 58.4, "image": "series/coco-chameleon/04-light-dark-blue/images/word-ocean.jpg", "color": {"en": "Dark blue", "zh": "深蓝", "hex": "#1B3F8B"}}, {"en": "dark blue", "zh": "深蓝", "ipa": "/dɑːrk bluː/", "start": 58.4, "end": 86.5, "image": "series/coco-chameleon/04-light-dark-blue/images/card-dark-blue.jpg"}], "spell": [{"w": "sky", "zh": "天空", "image": "series/coco-chameleon/04-light-dark-blue/images/word-sky.jpg", "start": 15.7, "end": 22.6, "lyric": "Light blue sky, light blue sky, whoosh-whoosh!"}, {"w": "ocean", "zh": "大海", "image": "series/coco-chameleon/04-light-dark-blue/images/word-ocean.jpg", "start": 51.2, "end": 58.4, "lyric": "Dark blue ocean, dark blue ocean, splash-splash!"}], "game": true}, {"id": "coco-05", "series": "coco-chameleon", "unit": "集", "no": 5, "color": {"en": "Light and Dark Pink", "zh": "浅粉和深粉", "hex": "#D4457C"}, "title": {"en": "Light Pink or Dark Pink?", "zh": "浅粉还是深粉？"}, "landscape": true, "duration": 66.2, "video": "", "videoWide": "", "audio": "series/coco-chameleon/05-light-dark-pink/song/song_coco05.mp3", "cover": "series/coco-chameleon/05-light-dark-pink/images/cover.jpg", "poster": "series/coco-chameleon/05-light-dark-pink/images/cover.jpg", "lyrics": [{"start": 0.0, "end": 7.4, "en": "Light pink or dark pink? Light pink or dark pink?", "zh": "浅粉还是深粉？"}, {"start": 7.4, "end": 14.2, "en": "Light pink pig, light pink pig, oink-oink!", "zh": "浅粉小猪，浅粉小猪，哼哼！"}, {"start": 14.2, "end": 17.7, "en": "Coco is light pink!", "zh": "Coco 是浅粉！"}, {"start": 17.7, "end": 21.6, "en": "Is Coco dark pink?", "zh": "Coco 是深粉吗？"}, {"start": 21.6, "end": 26.2, "en": "No! Light pink!", "zh": "不是！浅粉！"}, {"start": 26.2, "end": 33.0, "en": "Light pink or dark pink? Light pink or dark pink?", "zh": "浅粉还是深粉？"}, {"start": 33.0, "end": 39.3, "en": "Dark pink pig, dark pink pig, oink-oink!", "zh": "深粉小猪，深粉小猪，哼哼！"}, {"start": 39.3, "end": 43.2, "en": "Coco is dark pink!", "zh": "Coco 是深粉！"}, {"start": 43.2, "end": 47.3, "en": "Is Coco light pink?", "zh": "Coco 是浅粉吗？"}, {"start": 47.3, "end": 51.8, "en": "No! Dark pink!", "zh": "不是！深粉！"}, {"start": 51.8, "end": 58.3, "en": "Light pink or dark pink? Light pink or dark pink?", "zh": "浅粉还是深粉？"}, {"start": 58.9, "end": 65.0, "en": "Light pink or dark pink?", "zh": "浅粉还是深粉？"}], "words": [{"en": "pig", "zh": "小猪", "ipa": "/pɪɡ/", "start": 7.4, "end": 14.2, "image": "series/coco-chameleon/05-light-dark-pink/images/word-pig.jpg", "color": {"en": "Light pink", "zh": "浅粉", "hex": "#F8C8D8"}}, {"en": "light pink", "zh": "浅粉", "ipa": "/laɪt pɪŋk/", "start": 14.2, "end": 39.3, "image": "series/coco-chameleon/05-light-dark-pink/images/card-light-pink.jpg"}, {"en": "dark pink", "zh": "深粉", "ipa": "/dɑːrk pɪŋk/", "start": 39.3, "end": 58.9, "image": "series/coco-chameleon/05-light-dark-pink/images/card-dark-pink.jpg"}], "spell": [{"w": "pig", "zh": "小猪", "image": "series/coco-chameleon/05-light-dark-pink/images/word-pig.jpg", "start": 7.4, "end": 14.2, "lyric": "Light pink pig, light pink pig, oink-oink!"}], "game": true}, {"id": "coco-06", "series": "coco-chameleon", "unit": "集", "no": 6, "color": {"en": "Light, Middle, Dark", "zh": "浅·中·深", "hex": "#5DAA3B"}, "title": {"en": "Light, Middle, Dark", "zh": "最浅·中间·最深"}, "landscape": true, "duration": 86.7, "video": "", "videoWide": "", "audio": "series/coco-chameleon/06-light-middle-dark/song/song_coco06.mp3", "cover": "series/coco-chameleon/06-light-middle-dark/images/cover.jpg", "poster": "series/coco-chameleon/06-light-middle-dark/images/cover.jpg", "lyrics": [{"start": 1.1, "end": 11.8, "en": "Light, middle, dark! Light, middle, dark!", "zh": "最浅，中间，最深！"}, {"start": 11.8, "end": 21.7, "en": "Light green leaf, light green leaf, rustle-rustle!", "zh": "浅绿叶子，浅绿叶子，沙沙！"}, {"start": 21.7, "end": 26.0, "en": "Coco is light green!", "zh": "Coco 是浅绿！"}, {"start": 26.0, "end": 30.1, "en": "Is Coco dark green?", "zh": "Coco 是深绿吗？"}, {"start": 30.1, "end": 36.0, "en": "No! Light green!", "zh": "不是！浅绿！"}, {"start": 36.0, "end": 45.3, "en": "Light, middle, dark! Light, middle, dark!", "zh": "最浅，中间，最深！"}, {"start": 45.3, "end": 54.9, "en": "Medium green leaf, medium green leaf, rustle-rustle!", "zh": "中间绿叶子，中间绿叶子，沙沙！"}, {"start": 54.9, "end": 59.4, "en": "Coco is medium green!", "zh": "Coco 是中间绿！"}, {"start": 59.4, "end": 64.2, "en": "Light, middle, or dark?", "zh": "最浅，中间，还是最深？"}, {"start": 64.2, "end": 67.1, "en": "Middle!", "zh": "中间！"}, {"start": 67.1, "end": 76.4, "en": "Light, middle, dark! Light, middle, dark!", "zh": "最浅，中间，最深！"}, {"start": 76.4, "end": 86.1, "en": "Light, middle, or dark?", "zh": "最浅，中间，还是最深？"}], "words": [{"en": "leaf", "zh": "叶子", "ipa": "/liːf/", "start": 11.8, "end": 21.7, "image": "series/coco-chameleon/06-light-middle-dark/images/word-leaf.jpg", "color": {"en": "Light green", "zh": "浅绿", "hex": "#C5E6A6"}}, {"en": "light green", "zh": "浅绿", "ipa": "/laɪt ɡriːn/", "start": 21.7, "end": 54.9, "image": "series/coco-chameleon/06-light-middle-dark/images/card-light-green.jpg"}, {"en": "medium green", "zh": "中间绿", "ipa": "/ˈmiː.di.əm ɡriːn/", "start": 54.9, "end": 76.4, "image": "series/coco-chameleon/06-light-middle-dark/images/card-medium-green.jpg"}], "spell": [{"w": "leaf", "zh": "叶子", "image": "series/coco-chameleon/06-light-middle-dark/images/word-leaf.jpg", "start": 11.8, "end": 21.7, "lyric": "Light green leaf, light green leaf, rustle-rustle!"}], "game": true}, {"id": "coco-07", "series": "coco-chameleon", "unit": "集", "no": 7, "color": {"en": "Just as Dark", "zh": "一样深", "hex": "#1B3F8B"}, "title": {"en": "Just as Dark", "zh": "找一样深的"}, "landscape": true, "duration": 79.2, "video": "", "videoWide": "", "audio": "series/coco-chameleon/07-just-as-dark/song/song_coco07.mp3", "cover": "series/coco-chameleon/07-just-as-dark/images/cover.jpg", "poster": "series/coco-chameleon/07-just-as-dark/images/cover.jpg", "lyrics": [{"start": 3.1, "end": 10.1, "en": "Just as dark! Just as dark!", "zh": "找一样深的！"}, {"start": 10.1, "end": 17.1, "en": "Dark blue stone, dark blue stone, tap-tap!", "zh": "深蓝石头，深蓝石头，嗒嗒！"}, {"start": 17.1, "end": 20.6, "en": "Coco is dark blue!", "zh": "Coco 是深蓝！"}, {"start": 20.6, "end": 24.1, "en": "Is Coco light blue?", "zh": "Coco 是浅蓝吗？"}, {"start": 24.1, "end": 30.7, "en": "No! Dark blue!", "zh": "不是！深蓝！"}, {"start": 30.7, "end": 37.4, "en": "Just as dark! Just as dark!", "zh": "找一样深的！"}, {"start": 37.4, "end": 44.5, "en": "Dark blue blueberry, dark blue blueberry, pop-pop!", "zh": "深蓝蓝莓，深蓝蓝莓，啵啵！"}, {"start": 44.5, "end": 50.3, "en": "The same dark blue!", "zh": "一样的深蓝！"}, {"start": 50.3, "end": 54.8, "en": "Are they just as dark?", "zh": "它们一样深吗？"}, {"start": 54.8, "end": 58.1, "en": "Yes! The same!", "zh": "是的！一样！"}, {"start": 58.1, "end": 63.9, "en": "Just as dark! Just as dark!", "zh": "找一样深的！"}, {"start": 64.9, "end": 76.2, "en": "Can you find one just as dark?", "zh": "你能找到一样深的吗？"}], "words": [{"en": "stone", "zh": "石头", "ipa": "/stoʊn/", "start": 10.1, "end": 17.1, "image": "series/coco-chameleon/07-just-as-dark/images/word-stone.jpg", "color": {"en": "Dark blue", "zh": "深蓝", "hex": "#1B3F8B"}}, {"en": "dark blue", "zh": "深蓝", "ipa": "/dɑːrk bluː/", "start": 17.1, "end": 37.4, "image": "series/coco-chameleon/07-just-as-dark/images/card-dark-blue.jpg"}, {"en": "blueberry", "zh": "蓝莓", "ipa": "/ˈbluːˌber.i/", "start": 37.4, "end": 44.5, "image": "series/coco-chameleon/07-just-as-dark/images/word-blueberry.jpg", "color": {"en": "Dark blue", "zh": "深蓝", "hex": "#1B3F8B"}}], "spell": [{"w": "stone", "zh": "石头", "image": "series/coco-chameleon/07-just-as-dark/images/word-stone.jpg", "start": 10.1, "end": 17.1, "lyric": "Dark blue stone, dark blue stone, tap-tap!"}], "game": true}, {"id": "coco-08", "series": "coco-chameleon", "unit": "集", "no": 8, "color": {"en": "Warm and Cool", "zh": "暖和冷", "hex": "#D9A066"}, "title": {"en": "Warm Stone and Cool Ice Cube", "zh": "暖石头和冷冰块"}, "landscape": true, "duration": 70.0, "video": "", "videoWide": "", "audio": "series/coco-chameleon/08-warm-cool/song/song_coco08.mp3", "cover": "series/coco-chameleon/08-warm-cool/images/cover.jpg", "poster": "series/coco-chameleon/08-warm-cool/images/cover.jpg", "lyrics": [{"start": 3.5, "end": 10.7, "en": "Warm or cool? Warm or cool?", "zh": "暖还是冷？"}, {"start": 10.7, "end": 17.9, "en": "Warm stone, warm stone, tap-tap!", "zh": "暖暖的石头，暖暖的石头，嗒嗒！"}, {"start": 17.9, "end": 21.0, "en": "Coco feels warm!", "zh": "Coco 暖暖的！"}, {"start": 21.0, "end": 24.0, "en": "Is Coco cool?", "zh": "Coco 冷冷的吗？"}, {"start": 24.0, "end": 28.6, "en": "No! Warm!", "zh": "不是！暖暖的！"}, {"start": 28.6, "end": 36.0, "en": "Warm or cool? Warm or cool?", "zh": "暖还是冷？"}, {"start": 36.0, "end": 43.1, "en": "Cool ice cube, cool ice cube, clink-clink!", "zh": "冷冷的冰块，冷冷的冰块，叮叮！"}, {"start": 43.1, "end": 46.1, "en": "Coco feels cool!", "zh": "Coco 冷冷的！"}, {"start": 46.1, "end": 49.0, "en": "Is Coco warm?", "zh": "Coco 暖暖的吗？"}, {"start": 49.0, "end": 53.9, "en": "No! Cool!", "zh": "不是！冷冷的！"}, {"start": 53.9, "end": 61.9, "en": "Warm or cool? Warm or cool?", "zh": "暖还是冷？"}, {"start": 62.5, "end": 69.0, "en": "Warm or cool?", "zh": "暖还是冷？"}], "words": [{"en": "stone", "zh": "石头", "ipa": "/stoʊn/", "start": 10.7, "end": 17.9, "image": "series/coco-chameleon/08-warm-cool/images/word-stone.jpg"}, {"en": "warm", "zh": "暖", "ipa": "/wɔːrm/", "start": 17.9, "end": 36.0, "image": "series/coco-chameleon/08-warm-cool/images/card-warm.jpg"}, {"en": "ice cube", "zh": "冰块", "ipa": "/aɪs kjuːb/", "start": 36.0, "end": 43.1, "image": "series/coco-chameleon/08-warm-cool/images/word-ice-cube.jpg"}, {"en": "cool", "zh": "冷", "ipa": "/kuːl/", "start": 43.1, "end": 62.5, "image": "series/coco-chameleon/08-warm-cool/images/card-cool.jpg"}], "spell": [{"w": "stone", "zh": "石头", "image": "series/coco-chameleon/08-warm-cool/images/word-stone.jpg", "start": 10.7, "end": 17.9, "lyric": "Warm stone, warm stone, tap-tap!"}, {"w": "warm", "zh": "暖", "image": "series/coco-chameleon/08-warm-cool/images/card-warm.jpg", "start": 17.9, "end": 36.0, "lyric": "Coco feels warm!"}, {"w": "cool", "zh": "冷", "image": "series/coco-chameleon/08-warm-cool/images/card-cool.jpg", "start": 43.1, "end": 62.5, "lyric": "Coco feels cool!"}], "game": true}, {"id": "coco-09", "series": "coco-chameleon", "unit": "集", "no": 9, "color": {"en": "Review", "zh": "复习", "hex": "#8B5A2B"}, "title": {"en": "Coco Review One", "zh": "Coco 进阶复习一"}, "landscape": true, "duration": 80.6, "video": "", "videoWide": "", "audio": "series/coco-chameleon/09-review-one/song/song_coco09.mp3", "cover": "series/coco-chameleon/09-review-one/images/cover.jpg", "poster": "series/coco-chameleon/09-review-one/images/cover.jpg", "lyrics": [{"start": 4.8, "end": 13.7, "en": "Brown or gray? Light or dark?", "zh": "棕色还是灰色？浅还是深？"}, {"start": 13.7, "end": 18.3, "en": "Brown bear, brown bear, grr-grr!", "zh": "棕熊，棕熊，嗷嗷！"}, {"start": 18.3, "end": 22.3, "en": "Coco is brown!", "zh": "Coco 是棕色！"}, {"start": 22.3, "end": 27.0, "en": "Is Coco gray?", "zh": "Coco 是灰色吗？"}, {"start": 27.0, "end": 31.4, "en": "No! Brown!", "zh": "不是！棕色！"}, {"start": 31.4, "end": 40.1, "en": "Brown or gray? Light or dark?", "zh": "棕色还是灰色？浅还是深？"}, {"start": 40.1, "end": 49.1, "en": "Light blue sky, light blue sky, whoosh-whoosh!", "zh": "浅蓝天空，浅蓝天空，呼——！"}, {"start": 49.1, "end": 53.3, "en": "Coco is light blue!", "zh": "Coco 是浅蓝！"}, {"start": 53.3, "end": 57.9, "en": "Is Coco dark blue?", "zh": "Coco 是深蓝吗？"}, {"start": 57.9, "end": 62.4, "en": "No! Light blue!", "zh": "不是！浅蓝！"}, {"start": 62.4, "end": 70.8, "en": "Brown or gray? Light or dark?", "zh": "棕色还是灰色？浅还是深？"}, {"start": 70.8, "end": 79.7, "en": "Brown or gray? Light or dark?", "zh": "棕色还是灰色？浅还是深？"}], "words": [{"en": "bear", "zh": "熊", "ipa": "/ber/", "start": 13.7, "end": 18.3, "image": "series/coco-chameleon/09-review-one/images/word-bear.jpg", "color": {"en": "Brown", "zh": "棕色", "hex": "#8B5A2B"}}, {"en": "brown", "zh": "棕色", "ipa": "/braʊn/", "start": 18.3, "end": 40.1, "image": "series/coco-chameleon/09-review-one/images/card-brown.jpg"}, {"en": "sky", "zh": "天空", "ipa": "/skaɪ/", "start": 40.1, "end": 49.1, "image": "series/coco-chameleon/09-review-one/images/word-sky.jpg", "color": {"en": "Light blue", "zh": "浅蓝", "hex": "#A9D3F5"}}, {"en": "light blue", "zh": "浅蓝", "ipa": "/laɪt bluː/", "start": 49.1, "end": 70.8, "image": "series/coco-chameleon/09-review-one/images/card-light-blue.jpg"}], "spell": [{"w": "bear", "zh": "熊", "image": "series/coco-chameleon/09-review-one/images/word-bear.jpg", "start": 13.7, "end": 18.3, "lyric": "Brown bear, brown bear, grr-grr!"}, {"w": "brown", "zh": "棕色", "image": "series/coco-chameleon/09-review-one/images/card-brown.jpg", "start": 18.3, "end": 40.1, "lyric": "Coco is brown!"}, {"w": "sky", "zh": "天空", "image": "series/coco-chameleon/09-review-one/images/word-sky.jpg", "start": 40.1, "end": 49.1, "lyric": "Light blue sky, light blue sky, whoosh-whoosh!"}], "game": false}, {"id": "lulu-01", "series": "sing-with-lulu", "unit": "首", "no": 1, "color": {"en": "Colours Song", "zh": "颜色儿歌", "hex": "#D93A3A"}, "title": {"en": "Colours Song", "zh": "颜色儿歌"}, "landscape": true, "duration": 89.2, "video": "", "videoWide": "", "audio": "series/sing-with-lulu/01-colours/01-colours.mp3", "cover": "series/sing-with-lulu/01-colours/cover.jpg", "poster": "series/sing-with-lulu/01-colours/cover.jpg", "lyrics": [{"start": 2.9, "end": 4.8, "en": "Red, red, I see red,", "zh": "红色，红色，我看见红色，"}, {"start": 4.8, "end": 8.4, "en": "A red apple on my bed.", "zh": "我床上有一个红苹果。"}, {"start": 8.9, "end": 12.0, "en": "Blue, blue, I see blue,", "zh": "蓝色，蓝色，我看见蓝色，"}, {"start": 12.0, "end": 15.5, "en": "A blue bird is singing too.", "zh": "一只蓝鸟也在唱歌。"}, {"start": 15.5, "end": 19.3, "en": "Yellow, yellow, the yellow sun,", "zh": "黄色，黄色，黄黄的太阳，"}, {"start": 19.8, "end": 22.9, "en": "Green, green, the grass is fun.", "zh": "绿色，绿色，草地真好玩。"}, {"start": 22.9, "end": 26.5, "en": "Pink and purple flowers grow,", "zh": "粉色和紫色的花儿在开放，"}, {"start": 26.5, "end": 30.0, "en": "Orange, orange, hello, hello!", "zh": "橙色，橙色，你好，你好！"}, {"start": 30.5, "end": 33.9, "en": "Red, blue, yellow, green,", "zh": "红、蓝、黄、绿，"}, {"start": 34.0, "end": 37.5, "en": "The prettiest colours I have seen!", "zh": "我见过最美的颜色！"}, {"start": 38.0, "end": 41.2, "en": "Pink, purple, orange, brown,", "zh": "粉、紫、橙、棕，"}, {"start": 41.2, "end": 44.9, "en": "Colours all around my town!", "zh": "我的小镇到处是颜色！"}, {"start": 48.4, "end": 52.1, "en": "Brown, brown, a brown bear,", "zh": "棕色，棕色，一只棕熊，"}, {"start": 52.1, "end": 55.7, "en": "Black, black, a black cat there.", "zh": "黑色，黑色，那儿有只黑猫。"}, {"start": 55.7, "end": 59.6, "en": "White, white, a white cloud high,", "zh": "白色，白色，高高的白云，"}, {"start": 59.6, "end": 62.9, "en": "Colours, colours in the sky!", "zh": "颜色，颜色，在天空里！"}, {"start": 63.4, "end": 66.6, "en": "Red, blue, yellow, green,", "zh": "红、蓝、黄、绿，"}, {"start": 66.6, "end": 70.1, "en": "The prettiest colours I have seen!", "zh": "我见过最美的颜色！"}, {"start": 70.6, "end": 73.9, "en": "Pink, purple, orange, brown,", "zh": "粉、紫、橙、棕，"}, {"start": 73.9, "end": 77.8, "en": "Colours all around my town!", "zh": "我的小镇到处是颜色！"}], "words": [{"en": "red", "zh": "红色", "ipa": "/red/", "start": 2.9, "end": 8.9, "image": "series/sing-with-lulu/01-colours/word-red.jpg"}, {"en": "blue", "zh": "蓝色", "ipa": "/bluː/", "start": 8.9, "end": 15.5, "image": "series/sing-with-lulu/01-colours/word-blue.jpg"}, {"en": "yellow", "zh": "黄色", "ipa": "/ˈjeləʊ/", "start": 15.5, "end": 19.8, "image": "series/sing-with-lulu/01-colours/word-yellow.jpg"}, {"en": "green", "zh": "绿色", "ipa": "/ɡriːn/", "start": 19.8, "end": 22.9, "image": "series/sing-with-lulu/01-colours/word-green.jpg"}, {"en": "pink", "zh": "粉色", "ipa": "/pɪŋk/", "start": 22.9, "end": 24.4, "image": "series/sing-with-lulu/01-colours/word-pink.jpg"}, {"en": "purple", "zh": "紫色", "ipa": "/ˈpɜːpl/", "start": 24.4, "end": 26.5, "image": "series/sing-with-lulu/01-colours/word-purple.jpg"}, {"en": "orange", "zh": "橙色", "ipa": "/ˈɒrɪndʒ/", "start": 26.5, "end": 30.0, "image": "series/sing-with-lulu/01-colours/word-orange.jpg"}, {"en": "colour", "zh": "颜色", "ipa": "/ˈkʌlər/", "start": 34.0, "end": 38.0, "image": "series/sing-with-lulu/01-colours/word-colour.jpg"}, {"en": "brown", "zh": "棕色", "ipa": "/braʊn/", "start": 38.0, "end": 41.2, "image": "series/sing-with-lulu/01-colours/word-brown.jpg"}, {"en": "black", "zh": "黑色", "ipa": "/blæk/", "start": 52.1, "end": 55.7, "image": "series/sing-with-lulu/01-colours/word-black.jpg"}, {"en": "white", "zh": "白色", "ipa": "/waɪt/", "start": 55.7, "end": 59.6, "image": "series/sing-with-lulu/01-colours/word-white.jpg"}], "spell": [{"w": "red", "zh": "红色", "image": "series/sing-with-lulu/01-colours/word-red.jpg", "start": 2.9, "end": 8.9, "lyric": "Red, red, I see red,"}, {"w": "blue", "zh": "蓝色", "image": "series/sing-with-lulu/01-colours/word-blue.jpg", "start": 8.9, "end": 15.5, "lyric": "Blue, blue, I see blue,"}, {"w": "yellow", "zh": "黄色", "image": "series/sing-with-lulu/01-colours/word-yellow.jpg", "start": 15.5, "end": 19.8, "lyric": "Yellow, yellow, the yellow sun,"}, {"w": "green", "zh": "绿色", "image": "series/sing-with-lulu/01-colours/word-green.jpg", "start": 19.8, "end": 22.9, "lyric": "Green, green, the grass is fun."}, {"w": "pink", "zh": "粉色", "image": "series/sing-with-lulu/01-colours/word-pink.jpg", "start": 22.9, "end": 24.4, "lyric": "Pink and purple flowers grow,"}, {"w": "purple", "zh": "紫色", "image": "series/sing-with-lulu/01-colours/word-purple.jpg", "start": 24.4, "end": 26.5, "lyric": ""}, {"w": "orange", "zh": "橙色", "image": "series/sing-with-lulu/01-colours/word-orange.jpg", "start": 26.5, "end": 30.0, "lyric": "Orange, orange, hello, hello!"}, {"w": "colour", "zh": "颜色", "image": "series/sing-with-lulu/01-colours/word-colour.jpg", "start": 34.0, "end": 38.0, "lyric": "The prettiest colours I have seen!"}, {"w": "brown", "zh": "棕色", "image": "series/sing-with-lulu/01-colours/word-brown.jpg", "start": 38.0, "end": 41.2, "lyric": "Pink, purple, orange, brown,"}, {"w": "black", "zh": "黑色", "image": "series/sing-with-lulu/01-colours/word-black.jpg", "start": 52.1, "end": 55.7, "lyric": "Black, black, a black cat there."}, {"w": "white", "zh": "白色", "image": "series/sing-with-lulu/01-colours/word-white.jpg", "start": 55.7, "end": 59.6, "lyric": "White, white, a white cloud high,"}], "game": false}, {"id": "lulu-02", "series": "sing-with-lulu", "unit": "首", "no": 2, "color": {"en": "Numbers Song", "zh": "数字与时间", "hex": "#D93A3A"}, "title": {"en": "Numbers Song", "zh": "数字与时间"}, "landscape": true, "duration": 96.0, "video": "", "videoWide": "", "audio": "series/sing-with-lulu/02-numbers/02-numbers.mp3", "cover": "series/sing-with-lulu/02-numbers/cover.jpg", "poster": "series/sing-with-lulu/02-numbers/cover.jpg", "lyrics": [{"start": 2.0, "end": 3.8, "en": "One, one, two, two,", "zh": "一，一，二，二，"}, {"start": 3.8, "end": 5.7, "en": "Three, three, four, four.", "zh": "三，三，四，四。"}, {"start": 5.9, "end": 7.4, "en": "One, two, three, four,", "zh": "一、二、三、四，"}, {"start": 7.4, "end": 9.0, "en": "One, two, three, four!", "zh": "一、二、三、四！"}, {"start": 9.2, "end": 10.9, "en": "Five, five, six, six,", "zh": "五，五，六，六，"}, {"start": 11.1, "end": 12.7, "en": "Seven, seven, eight, eight.", "zh": "七，七，八，八。"}, {"start": 12.7, "end": 14.4, "en": "Five, six, seven, eight,", "zh": "五、六、七、八，"}, {"start": 14.4, "end": 16.0, "en": "Nine, nine, ten, ten!", "zh": "九，九，十，十！"}, {"start": 16.2, "end": 17.8, "en": "It's two o'clock, two o'clock,", "zh": "两点钟了，两点钟，"}, {"start": 17.9, "end": 19.5, "en": "It's ten o'clock, ten o'clock!", "zh": "十点钟了，十点钟！"}, {"start": 19.6, "end": 21.4, "en": "How old are you? Six years old,", "zh": "你几岁了？六岁，"}, {"start": 21.4, "end": 23.0, "en": "Six years old, six years old!", "zh": "六岁，六岁！"}, {"start": 29.6, "end": 33.5, "en": "This year, this year, how old am I?", "zh": "今年，今年，我几岁？"}, {"start": 33.7, "end": 37.0, "en": "I am eight years old!", "zh": "我八岁了！"}, {"start": 37.1, "end": 38.7, "en": "It's two o'clock, two o'clock,", "zh": "两点钟了，两点钟，"}, {"start": 38.9, "end": 40.4, "en": "It's ten o'clock, ten o'clock!", "zh": "十点钟了，十点钟！"}, {"start": 40.4, "end": 42.4, "en": "How old are you? Six years old,", "zh": "你几岁了？六岁，"}, {"start": 42.4, "end": 44.0, "en": "Six years old, six years old!", "zh": "六岁，六岁！"}, {"start": 44.0, "end": 47.5, "en": "One, two, three, four,", "zh": "一、二、三、四，"}, {"start": 47.7, "end": 49.3, "en": "One, two, three, four!", "zh": "一、二、三、四！"}, {"start": 49.3, "end": 51.0, "en": "One, two, three, four,", "zh": "一、二、三、四，"}, {"start": 51.1, "end": 52.8, "en": "Five, five, six, six,", "zh": "五，五，六，六，"}, {"start": 53.0, "end": 54.5, "en": "Seven, seven, eight, eight.", "zh": "七，七，八，八。"}, {"start": 54.5, "end": 56.2, "en": "Five, six, seven, eight,", "zh": "五、六、七、八，"}, {"start": 56.2, "end": 58.0, "en": "Nine, nine, ten, ten!", "zh": "九，九，十，十！"}, {"start": 58.0, "end": 59.6, "en": "It's two o'clock, two o'clock,", "zh": "两点钟了，两点钟，"}, {"start": 59.7, "end": 61.3, "en": "It's ten o'clock, ten o'clock!", "zh": "十点钟了，十点钟！"}, {"start": 61.4, "end": 63.2, "en": "How old are you? Six years old,", "zh": "你几岁了？六岁，"}, {"start": 63.2, "end": 64.8, "en": "Six years old, six years old!", "zh": "六岁，六岁！"}, {"start": 64.8, "end": 67.9, "en": "My sister is five years old,", "zh": "妹妹五岁了，"}, {"start": 67.9, "end": 71.5, "en": "My brother is nine years old.", "zh": "哥哥九岁了。"}, {"start": 71.5, "end": 75.3, "en": "This year, this year, how old am I?", "zh": "今年，今年，我几岁？"}, {"start": 75.7, "end": 78.7, "en": "I am eight years old!", "zh": "我八岁了！"}, {"start": 78.7, "end": 80.6, "en": "It's two o'clock, two o'clock,", "zh": "两点钟了，两点钟，"}, {"start": 80.8, "end": 82.4, "en": "It's ten o'clock, ten o'clock!", "zh": "十点钟了，十点钟！"}, {"start": 82.5, "end": 84.3, "en": "How old are you? Six years old,", "zh": "你几岁了？六岁，"}, {"start": 85.1, "end": 91.7, "en": "Six years old, six years old!", "zh": "六岁，六岁！"}], "words": [{"en": "one", "zh": "一", "ipa": "/wʌn/", "start": 2.0, "end": 3.1, "image": "series/sing-with-lulu/02-numbers/word-one.jpg"}, {"en": "two", "zh": "二", "ipa": "/tuː/", "start": 3.1, "end": 3.8, "image": "series/sing-with-lulu/02-numbers/word-two.jpg"}, {"en": "three", "zh": "三", "ipa": "/θriː/", "start": 3.8, "end": 5.0, "image": "series/sing-with-lulu/02-numbers/word-three.jpg"}, {"en": "four", "zh": "四", "ipa": "/fɔː(r)/", "start": 5.0, "end": 9.2, "image": "series/sing-with-lulu/02-numbers/word-four.jpg"}, {"en": "five", "zh": "五", "ipa": "/faɪv/", "start": 9.2, "end": 10.2, "image": "series/sing-with-lulu/02-numbers/word-five.jpg"}, {"en": "six", "zh": "六", "ipa": "/sɪks/", "start": 10.2, "end": 11.1, "image": "series/sing-with-lulu/02-numbers/word-six.jpg"}, {"en": "seven", "zh": "七", "ipa": "/ˈsevn/", "start": 11.1, "end": 14.4, "image": "series/sing-with-lulu/02-numbers/word-seven.jpg"}, {"en": "nine", "zh": "九", "ipa": "/naɪn/", "start": 14.4, "end": 15.0, "image": "series/sing-with-lulu/02-numbers/word-nine.jpg"}, {"en": "ten", "zh": "十", "ipa": "/ten/", "start": 15.0, "end": 16.2, "image": "series/sing-with-lulu/02-numbers/word-ten.jpg"}, {"en": "o'clock", "zh": "…点钟", "ipa": "/əˈklɒk/", "start": 16.2, "end": 17.8, "image": "series/sing-with-lulu/02-numbers/word-o-clock.jpg"}, {"en": "ten o'clock", "zh": "十点钟", "ipa": "/ten əˈklɒk/", "start": 17.9, "end": 19.6, "image": "series/sing-with-lulu/02-numbers/word-ten-oclock.jpg"}, {"en": "year", "zh": "年", "ipa": "/jɪə(r)/", "start": 19.6, "end": 23.0, "image": "series/sing-with-lulu/02-numbers/word-year.jpg"}, {"en": "old", "zh": "……岁的", "ipa": "/əʊld/", "start": 64.8, "end": 75.3, "image": "series/sing-with-lulu/02-numbers/word-old.jpg"}, {"en": "eight", "zh": "八", "ipa": "/eɪt/", "start": 33.7, "end": 37.0, "image": "series/sing-with-lulu/02-numbers/word-eight.jpg"}], "spell": [{"w": "one", "zh": "一", "image": "series/sing-with-lulu/02-numbers/word-one.jpg", "start": 2.0, "end": 3.1, "lyric": "One, one, two, two,"}, {"w": "two", "zh": "二", "image": "series/sing-with-lulu/02-numbers/word-two.jpg", "start": 3.1, "end": 3.8, "lyric": ""}, {"w": "three", "zh": "三", "image": "series/sing-with-lulu/02-numbers/word-three.jpg", "start": 3.8, "end": 5.0, "lyric": "Three, three, four, four."}, {"w": "four", "zh": "四", "image": "series/sing-with-lulu/02-numbers/word-four.jpg", "start": 5.0, "end": 9.2, "lyric": "One, two, three, four,"}, {"w": "five", "zh": "五", "image": "series/sing-with-lulu/02-numbers/word-five.jpg", "start": 9.2, "end": 10.2, "lyric": "Five, five, six, six,"}, {"w": "six", "zh": "六", "image": "series/sing-with-lulu/02-numbers/word-six.jpg", "start": 10.2, "end": 11.1, "lyric": ""}, {"w": "seven", "zh": "七", "image": "series/sing-with-lulu/02-numbers/word-seven.jpg", "start": 11.1, "end": 14.4, "lyric": "Seven, seven, eight, eight."}, {"w": "nine", "zh": "九", "image": "series/sing-with-lulu/02-numbers/word-nine.jpg", "start": 14.4, "end": 15.0, "lyric": "Nine, nine, ten, ten!"}, {"w": "ten", "zh": "十", "image": "series/sing-with-lulu/02-numbers/word-ten.jpg", "start": 15.0, "end": 16.2, "lyric": ""}, {"w": "year", "zh": "年", "image": "series/sing-with-lulu/02-numbers/word-year.jpg", "start": 19.6, "end": 23.0, "lyric": "How old are you? Six years old,"}, {"w": "old", "zh": "……岁的", "image": "series/sing-with-lulu/02-numbers/word-old.jpg", "start": 64.8, "end": 75.3, "lyric": "My sister is five years old,"}, {"w": "eight", "zh": "八", "image": "series/sing-with-lulu/02-numbers/word-eight.jpg", "start": 33.7, "end": 37.0, "lyric": "I am eight years old!"}], "game": false}, {"id": "lulu-03", "series": "sing-with-lulu", "unit": "首", "no": 3, "color": {"en": "My Family", "zh": "我的家人", "hex": "#D93A3A"}, "title": {"en": "My Family", "zh": "我的家人"}, "landscape": true, "duration": 84.8, "video": "", "videoWide": "", "audio": "series/sing-with-lulu/03-my-family/03-my-family.mp3", "cover": "series/sing-with-lulu/03-my-family/cover.jpg", "poster": "series/sing-with-lulu/03-my-family/cover.jpg", "lyrics": [{"start": 2.2, "end": 5.9, "en": "Father, father, this is my father,", "zh": "爸爸，爸爸，这是我的爸爸，"}, {"start": 5.9, "end": 9.9, "en": "I call him dad, I call him dad.", "zh": "我叫他爸爸，我叫他爸爸。"}, {"start": 9.9, "end": 13.9, "en": "Mother, mother, this is my mother,", "zh": "妈妈，妈妈，这是我的妈妈，"}, {"start": 13.9, "end": 17.8, "en": "I call her mum, I call her mum.", "zh": "我叫她妈妈，我叫她妈妈。"}, {"start": 17.8, "end": 22.1, "en": "This is my family, my family,", "zh": "这是我的家，我的家，"}, {"start": 23.0, "end": 25.8, "en": "Dad and mum and me, and me!", "zh": "爸爸妈妈和我，还有我！"}, {"start": 25.8, "end": 30.5, "en": "My family loves us, loves us,", "zh": "家人爱我们，爱我们，"}, {"start": 31.6, "end": 33.8, "en": "Father, mother, baby and me!", "zh": "爸爸、妈妈、宝宝和我！"}, {"start": 34.8, "end": 38.9, "en": "Brother, brother, this is my brother,", "zh": "哥哥，哥哥，这是我的哥哥，"}, {"start": 38.9, "end": 42.9, "en": "I love my brother, my brother.", "zh": "我爱我的哥哥，我的哥哥。"}, {"start": 42.9, "end": 46.9, "en": "Sister, sister, this is my sister,", "zh": "妹妹，妹妹，这是我的妹妹，"}, {"start": 46.9, "end": 50.9, "en": "I love my sister, my sister.", "zh": "我爱我的妹妹，我的妹妹。"}, {"start": 52.2, "end": 55.9, "en": "Baby, baby, look at the baby,", "zh": "宝宝，宝宝，看看宝宝，"}, {"start": 55.9, "end": 59.7, "en": "The baby looks at me, at me.", "zh": "宝宝看着我，看着我。"}, {"start": 59.7, "end": 63.9, "en": "Baby, baby, come to me,", "zh": "宝宝，宝宝，到我这儿来，"}, {"start": 63.9, "end": 67.4, "en": "The baby is in my family.", "zh": "宝宝是我家的一员。"}, {"start": 67.4, "end": 72.0, "en": "This is my family, my family,", "zh": "这是我的家，我的家，"}, {"start": 72.0, "end": 74.9, "en": "Dad and mum and me, and me!", "zh": "爸爸妈妈和我，还有我！"}, {"start": 74.9, "end": 78.3, "en": "My family loves us, loves us,", "zh": "家人爱我们，爱我们，"}, {"start": 80.3, "end": 82.7, "en": "Father, mother, baby and me!", "zh": "爸爸、妈妈、宝宝和我！"}], "words": [{"en": "father", "zh": "父亲", "ipa": "/ˈfɑːðər/", "start": 2.2, "end": 5.9, "image": "series/sing-with-lulu/03-my-family/word-father.jpg"}, {"en": "dad", "zh": "爸爸", "ipa": "/dæd/", "start": 5.9, "end": 9.9, "image": "series/sing-with-lulu/03-my-family/word-dad.jpg"}, {"en": "mother", "zh": "母亲", "ipa": "/ˈmʌðər/", "start": 9.9, "end": 13.9, "image": "series/sing-with-lulu/03-my-family/word-mother.jpg"}, {"en": "mum", "zh": "妈妈", "ipa": "/mʌm/", "start": 13.9, "end": 17.8, "image": "series/sing-with-lulu/03-my-family/word-mum.jpg"}, {"en": "family", "zh": "家庭", "ipa": "/ˈfæməli/", "start": 17.8, "end": 23.0, "image": "series/sing-with-lulu/03-my-family/word-family.jpg"}, {"en": "me", "zh": "我", "ipa": "/miː/", "start": 23.0, "end": 25.8, "image": "series/sing-with-lulu/03-my-family/word-me.jpg"}, {"en": "us", "zh": "我们", "ipa": "/ʌs/", "start": 25.8, "end": 34.8, "image": "series/sing-with-lulu/03-my-family/word-us.jpg"}, {"en": "brother", "zh": "哥哥/弟弟", "ipa": "/ˈbrʌðər/", "start": 34.8, "end": 42.9, "image": "series/sing-with-lulu/03-my-family/word-brother.jpg"}, {"en": "sister", "zh": "姐姐/妹妹", "ipa": "/ˈsɪstər/", "start": 42.9, "end": 52.2, "image": "series/sing-with-lulu/03-my-family/word-sister.jpg"}, {"en": "baby", "zh": "宝宝", "ipa": "/ˈbeɪbi/", "start": 52.2, "end": 67.4, "image": "series/sing-with-lulu/03-my-family/word-baby.jpg"}], "spell": [{"w": "father", "zh": "父亲", "image": "series/sing-with-lulu/03-my-family/word-father.jpg", "start": 2.2, "end": 5.9, "lyric": "Father, father, this is my father,"}, {"w": "dad", "zh": "爸爸", "image": "series/sing-with-lulu/03-my-family/word-dad.jpg", "start": 5.9, "end": 9.9, "lyric": "I call him dad, I call him dad."}, {"w": "mother", "zh": "母亲", "image": "series/sing-with-lulu/03-my-family/word-mother.jpg", "start": 9.9, "end": 13.9, "lyric": "Mother, mother, this is my mother,"}, {"w": "mum", "zh": "妈妈", "image": "series/sing-with-lulu/03-my-family/word-mum.jpg", "start": 13.9, "end": 17.8, "lyric": "I call her mum, I call her mum."}, {"w": "family", "zh": "家庭", "image": "series/sing-with-lulu/03-my-family/word-family.jpg", "start": 17.8, "end": 23.0, "lyric": "This is my family, my family,"}, {"w": "me", "zh": "我", "image": "series/sing-with-lulu/03-my-family/word-me.jpg", "start": 23.0, "end": 25.8, "lyric": "Dad and mum and me, and me!"}, {"w": "us", "zh": "我们", "image": "series/sing-with-lulu/03-my-family/word-us.jpg", "start": 25.8, "end": 34.8, "lyric": "My family loves us, loves us,"}, {"w": "sister", "zh": "姐姐/妹妹", "image": "series/sing-with-lulu/03-my-family/word-sister.jpg", "start": 42.9, "end": 52.2, "lyric": "Sister, sister, this is my sister,"}, {"w": "baby", "zh": "宝宝", "image": "series/sing-with-lulu/03-my-family/word-baby.jpg", "start": 52.2, "end": 67.4, "lyric": "Baby, baby, look at the baby,"}], "game": false}, {"id": "lulu-04", "series": "sing-with-lulu", "unit": "首", "no": 4, "color": {"en": "Grandpa and Grandma", "zh": "爷爷奶奶和亲戚", "hex": "#D93A3A"}, "title": {"en": "Grandpa and Grandma", "zh": "爷爷奶奶和亲戚"}, "landscape": true, "duration": 71.2, "video": "", "videoWide": "", "audio": "series/sing-with-lulu/04-grandpa-grandma/04-grandpa-grandma.mp3", "cover": "series/sing-with-lulu/04-grandpa-grandma/cover.jpg", "poster": "series/sing-with-lulu/04-grandpa-grandma/cover.jpg", "lyrics": [{"start": 0.7, "end": 4.2, "en": "This is my grandfather, grandfather,", "zh": "这是我的祖父，祖父，"}, {"start": 4.9, "end": 7.5, "en": "I call him grandpa, grandpa.", "zh": "我叫他爷爷，爷爷。"}, {"start": 8.0, "end": 10.8, "en": "This is my grandmother, grandmother,", "zh": "这是我的祖母，祖母，"}, {"start": 11.4, "end": 14.5, "en": "I call her grandma, grandma.", "zh": "我叫她奶奶，奶奶。"}, {"start": 15.1, "end": 18.0, "en": "I love them, I love them,", "zh": "我爱他们，我爱他们，"}, {"start": 18.2, "end": 21.6, "en": "Grandfather, grandmother, I love them!", "zh": "祖父、祖母，我爱他们！"}, {"start": 22.1, "end": 25.0, "en": "Aunt and uncle, I love them,", "zh": "阿姨和叔叔，我爱他们，"}, {"start": 25.0, "end": 28.1, "en": "I love them, I love them!", "zh": "我爱他们，我爱他们！"}, {"start": 28.1, "end": 31.3, "en": "This is my aunt, my aunt,", "zh": "这是我的阿姨，我的阿姨，"}, {"start": 31.3, "end": 34.6, "en": "Aunt, aunt, I love my aunt.", "zh": "阿姨，阿姨，我爱我的阿姨。"}, {"start": 34.6, "end": 38.4, "en": "This is my uncle, my uncle,", "zh": "这是我的叔叔，我的叔叔，"}, {"start": 38.6, "end": 41.8, "en": "Uncle, uncle, I love my uncle.", "zh": "叔叔，叔叔，我爱我的叔叔。"}, {"start": 41.8, "end": 45.5, "en": "This is my cousin, my cousin,", "zh": "这是我的表弟，我的表弟，"}, {"start": 46.1, "end": 48.8, "en": "Cousin, cousin, I love my cousin.", "zh": "表弟，表弟，我爱我的表弟。"}, {"start": 48.8, "end": 52.3, "en": "Grandpa, grandma, and my cousin,", "zh": "爷爷、奶奶，还有我的表弟，"}, {"start": 52.3, "end": 55.7, "en": "I love them, I love them!", "zh": "我爱他们，我爱他们！"}, {"start": 55.7, "end": 59.3, "en": "I love them, I love them,", "zh": "我爱他们，我爱他们，"}, {"start": 59.5, "end": 63.0, "en": "Grandfather, grandmother, I love them!", "zh": "祖父、祖母，我爱他们！"}, {"start": 63.5, "end": 66.0, "en": "Aunt and uncle, I love them,", "zh": "阿姨和叔叔，我爱他们，"}, {"start": 66.2, "end": 69.2, "en": "I love them, I love them!", "zh": "我爱他们，我爱他们！"}], "words": [{"en": "grandfather", "zh": "祖父／外祖父", "ipa": "/ˈɡrænfɑːðə(r)/", "start": 0.7, "end": 4.9, "image": "series/sing-with-lulu/04-grandpa-grandma/word-grandfather.jpg"}, {"en": "grandpa", "zh": "爷爷／外公", "ipa": "/ˈɡrænpɑː/", "start": 4.9, "end": 8.0, "image": "series/sing-with-lulu/04-grandpa-grandma/word-grandpa.jpg"}, {"en": "grandmother", "zh": "祖母／外祖母", "ipa": "/ˈɡrænmʌðə(r)/", "start": 8.0, "end": 11.4, "image": "series/sing-with-lulu/04-grandpa-grandma/word-grandmother.jpg"}, {"en": "grandma", "zh": "奶奶／外婆", "ipa": "/ˈɡrænmɑː/", "start": 11.4, "end": 15.1, "image": "series/sing-with-lulu/04-grandpa-grandma/word-grandma.jpg"}, {"en": "them", "zh": "他们", "ipa": "/ðem/", "start": 15.1, "end": 22.1, "image": "series/sing-with-lulu/04-grandpa-grandma/word-them.jpg"}, {"en": "aunt", "zh": "阿姨／姑姑", "ipa": "/ɑːnt/", "start": 28.1, "end": 34.6, "image": "series/sing-with-lulu/04-grandpa-grandma/word-aunt.jpg"}, {"en": "uncle", "zh": "叔叔／舅舅", "ipa": "/ˈʌŋkl/", "start": 34.6, "end": 41.8, "image": "series/sing-with-lulu/04-grandpa-grandma/word-uncle.jpg"}, {"en": "cousin", "zh": "表亲／堂亲", "ipa": "/ˈkʌzn/", "start": 41.8, "end": 52.3, "image": "series/sing-with-lulu/04-grandpa-grandma/word-cousin.jpg"}], "spell": [{"w": "them", "zh": "他们", "image": "series/sing-with-lulu/04-grandpa-grandma/word-them.jpg", "start": 15.1, "end": 22.1, "lyric": "I love them, I love them,"}, {"w": "aunt", "zh": "阿姨／姑姑", "image": "series/sing-with-lulu/04-grandpa-grandma/word-aunt.jpg", "start": 28.1, "end": 34.6, "lyric": "This is my aunt, my aunt,"}, {"w": "uncle", "zh": "叔叔／舅舅", "image": "series/sing-with-lulu/04-grandpa-grandma/word-uncle.jpg", "start": 34.6, "end": 41.8, "lyric": "This is my uncle, my uncle,"}, {"w": "cousin", "zh": "表亲／堂亲", "image": "series/sing-with-lulu/04-grandpa-grandma/word-cousin.jpg", "start": 41.8, "end": 52.3, "lyric": "This is my cousin, my cousin,"}], "game": false}, {"id": "lulu-05", "series": "sing-with-lulu", "unit": "首", "no": 5, "color": {"en": "At the Zoo", "zh": "去动物园", "hex": "#D93A3A"}, "title": {"en": "At the Zoo", "zh": "去动物园"}, "landscape": true, "duration": 70.0, "video": "", "videoWide": "", "audio": "series/sing-with-lulu/05-at-the-zoo/05-at-the-zoo.mp3", "cover": "series/sing-with-lulu/05-at-the-zoo/cover.jpg", "poster": "series/sing-with-lulu/05-at-the-zoo/cover.jpg", "lyrics": [{"start": 1.2, "end": 5.0, "en": "Lion, lion, I see a lion,", "zh": "狮子，狮子，我看见一只狮子，"}, {"start": 5.0, "end": 8.5, "en": "Tiger, tiger, I see a tiger.", "zh": "老虎，老虎，我看见一只老虎。"}, {"start": 8.5, "end": 11.4, "en": "A lion and a tiger at the zoo,", "zh": "动物园里有狮子和老虎，"}, {"start": 11.4, "end": 15.7, "en": "At the zoo, at the zoo!", "zh": "在动物园，在动物园！"}, {"start": 15.7, "end": 18.4, "en": "Come to the zoo, come to the zoo,", "zh": "来动物园，来动物园，"}, {"start": 18.4, "end": 21.4, "en": "See an animal, see an animal!", "zh": "看动物，看动物！"}, {"start": 22.0, "end": 25.0, "en": "Zoo, zoo, at the zoo,", "zh": "动物园，动物园，在动物园，"}, {"start": 25.0, "end": 27.8, "en": "I see an animal at the zoo!", "zh": "我在动物园看见动物！"}, {"start": 27.8, "end": 32.2, "en": "Elephant, elephant, I see an elephant,", "zh": "大象，大象，我看见一头大象，"}, {"start": 32.7, "end": 35.6, "en": "Monkey, monkey, I see a monkey.", "zh": "猴子，猴子，我看见一只猴子。"}, {"start": 35.8, "end": 38.6, "en": "Giraffe, giraffe, I see a giraffe,", "zh": "长颈鹿，长颈鹿，我看见一只长颈鹿，"}, {"start": 39.0, "end": 42.4, "en": "Panda, panda, I see a panda.", "zh": "熊猫，熊猫，我看见一只熊猫。"}, {"start": 42.5, "end": 46.0, "en": "Red panda, red panda, I see a red panda,", "zh": "小熊猫，小熊猫，我看见一只小熊猫，"}, {"start": 46.1, "end": 49.2, "en": "Bear, bear, I see a bear.", "zh": "熊，熊，我看见一只熊。"}, {"start": 49.6, "end": 52.4, "en": "Fox, fox, I see a fox,", "zh": "狐狸，狐狸，我看见一只狐狸，"}, {"start": 52.9, "end": 55.8, "en": "Animals, animals, at the zoo!", "zh": "动物们，动物们，在动物园！"}, {"start": 55.8, "end": 59.3, "en": "Come to the zoo, come to the zoo,", "zh": "来动物园，来动物园，"}, {"start": 59.6, "end": 62.3, "en": "See an animal, see an animal!", "zh": "看动物，看动物！"}, {"start": 62.3, "end": 65.9, "en": "Zoo, zoo, at the zoo,", "zh": "动物园，动物园，在动物园，"}, {"start": 66.1, "end": 68.5, "en": "I see an animal at the zoo!", "zh": "我在动物园看见动物！"}], "words": [{"en": "lion", "zh": "狮子", "ipa": "/ˈlaɪən/", "start": 1.2, "end": 5.0, "image": "series/sing-with-lulu/05-at-the-zoo/word-lion.jpg"}, {"en": "tiger", "zh": "老虎", "ipa": "/ˈtaɪɡə(r)/", "start": 5.0, "end": 11.4, "image": "series/sing-with-lulu/05-at-the-zoo/word-tiger.jpg"}, {"en": "zoo", "zh": "动物园", "ipa": "/zuː/", "start": 11.4, "end": 18.4, "image": "series/sing-with-lulu/05-at-the-zoo/word-zoo.jpg"}, {"en": "animal", "zh": "动物", "ipa": "/ˈænɪml/", "start": 18.4, "end": 21.4, "image": "series/sing-with-lulu/05-at-the-zoo/word-animal.jpg"}, {"en": "elephant", "zh": "大象", "ipa": "/ˈelɪfənt/", "start": 27.8, "end": 32.7, "image": "series/sing-with-lulu/05-at-the-zoo/word-elephant.jpg"}, {"en": "monkey", "zh": "猴子", "ipa": "/ˈmʌŋki/", "start": 32.7, "end": 35.8, "image": "series/sing-with-lulu/05-at-the-zoo/word-monkey.jpg"}, {"en": "giraffe", "zh": "长颈鹿", "ipa": "/dʒəˈrɑːf/", "start": 35.8, "end": 39.0, "image": "series/sing-with-lulu/05-at-the-zoo/word-giraffe.jpg"}, {"en": "panda", "zh": "熊猫", "ipa": "/ˈpændə/", "start": 39.0, "end": 42.5, "image": "series/sing-with-lulu/05-at-the-zoo/word-panda.jpg"}, {"en": "red panda", "zh": "小熊猫", "ipa": "/red ˈpændə/", "start": 42.5, "end": 46.1, "image": "series/sing-with-lulu/05-at-the-zoo/word-red-panda.jpg"}, {"en": "bear", "zh": "熊", "ipa": "/beə(r)/", "start": 46.1, "end": 49.6, "image": "series/sing-with-lulu/05-at-the-zoo/word-bear.jpg"}, {"en": "fox", "zh": "狐狸", "ipa": "/fɒks/", "start": 49.6, "end": 52.4, "image": "series/sing-with-lulu/05-at-the-zoo/word-fox.jpg"}], "spell": [{"w": "lion", "zh": "狮子", "image": "series/sing-with-lulu/05-at-the-zoo/word-lion.jpg", "start": 1.2, "end": 5.0, "lyric": "Lion, lion, I see a lion,"}, {"w": "tiger", "zh": "老虎", "image": "series/sing-with-lulu/05-at-the-zoo/word-tiger.jpg", "start": 5.0, "end": 11.4, "lyric": "Tiger, tiger, I see a tiger."}, {"w": "zoo", "zh": "动物园", "image": "series/sing-with-lulu/05-at-the-zoo/word-zoo.jpg", "start": 11.4, "end": 18.4, "lyric": "At the zoo, at the zoo!"}, {"w": "animal", "zh": "动物", "image": "series/sing-with-lulu/05-at-the-zoo/word-animal.jpg", "start": 18.4, "end": 21.4, "lyric": "See an animal, see an animal!"}, {"w": "monkey", "zh": "猴子", "image": "series/sing-with-lulu/05-at-the-zoo/word-monkey.jpg", "start": 32.7, "end": 35.8, "lyric": "Monkey, monkey, I see a monkey."}, {"w": "panda", "zh": "熊猫", "image": "series/sing-with-lulu/05-at-the-zoo/word-panda.jpg", "start": 39.0, "end": 42.5, "lyric": "Panda, panda, I see a panda."}, {"w": "bear", "zh": "熊", "image": "series/sing-with-lulu/05-at-the-zoo/word-bear.jpg", "start": 46.1, "end": 49.6, "lyric": "Bear, bear, I see a bear."}, {"w": "fox", "zh": "狐狸", "image": "series/sing-with-lulu/05-at-the-zoo/word-fox.jpg", "start": 49.6, "end": 52.4, "lyric": "Fox, fox, I see a fox,"}], "game": false}, {"id": "lulu-06", "series": "sing-with-lulu", "unit": "首", "no": 6, "color": {"en": "Pets and the Farm", "zh": "宠物和农场", "hex": "#D93A3A"}, "title": {"en": "Pets and the Farm", "zh": "宠物和农场"}, "landscape": true, "duration": 70.8, "video": "", "videoWide": "", "audio": "series/sing-with-lulu/06-pets-farm/06-pets-farm.mp3", "cover": "series/sing-with-lulu/06-pets-farm/cover.jpg", "poster": "series/sing-with-lulu/06-pets-farm/cover.jpg", "lyrics": [{"start": 0.0, "end": 4.1, "en": "I have a pet, I have a pet,", "zh": "我有一只宠物，我有一只宠物，"}, {"start": 4.1, "end": 7.9, "en": "A cute, cute pet!", "zh": "一只可爱可爱的宠物！"}, {"start": 7.9, "end": 11.6, "en": "Cat, cat, a cute cat,", "zh": "猫，猫，一只可爱的猫，"}, {"start": 11.6, "end": 14.9, "en": "My pet is a cat, a cat.", "zh": "我的宠物是一只猫，一只猫。"}, {"start": 15.4, "end": 19.2, "en": "Pet, pet, I have a pet,", "zh": "宠物，宠物，我有一只宠物，"}, {"start": 19.2, "end": 21.3, "en": "A cute, cute, cute pet!", "zh": "一只可爱可爱可爱的宠物！"}, {"start": 21.3, "end": 25.1, "en": "On the farm, on the farm,", "zh": "在农场，在农场，"}, {"start": 25.1, "end": 28.6, "en": "A cute pet on the farm!", "zh": "农场里一只可爱的宠物！"}, {"start": 28.6, "end": 32.1, "en": "Dog, dog, a cute dog,", "zh": "狗，狗，一只可爱的狗，"}, {"start": 32.1, "end": 34.9, "en": "My pet is a dog, a dog.", "zh": "我的宠物是一只狗，一只狗。"}, {"start": 35.8, "end": 38.8, "en": "Fish, fish, a cute fish,", "zh": "鱼，鱼，一条可爱的鱼，"}, {"start": 38.8, "end": 42.2, "en": "My pet is a fish, a fish.", "zh": "我的宠物是一条鱼，一条鱼。"}, {"start": 42.2, "end": 45.9, "en": "Bird, bird, I see a bird,", "zh": "鸟，鸟，我看见一只鸟，"}, {"start": 45.9, "end": 49.2, "en": "A cute bird, a cute bird.", "zh": "一只可爱的鸟，一只可爱的鸟。"}, {"start": 49.2, "end": 52.7, "en": "Rabbit, rabbit, I see a rabbit,", "zh": "兔子，兔子，我看见一只兔子，"}, {"start": 52.7, "end": 56.0, "en": "Duck, duck, a duck on the farm!", "zh": "鸭子，鸭子，农场里有一只鸭子！"}, {"start": 56.0, "end": 59.5, "en": "Pet, pet, I have a pet,", "zh": "宠物，宠物，我有一只宠物，"}, {"start": 59.5, "end": 62.1, "en": "A cute, cute, cute pet!", "zh": "一只可爱可爱可爱的宠物！"}, {"start": 62.1, "end": 65.8, "en": "On the farm, on the farm,", "zh": "在农场，在农场，"}, {"start": 65.8, "end": 68.8, "en": "A cute pet on the farm!", "zh": "农场里一只可爱的宠物！"}], "words": [{"en": "pet", "zh": "宠物", "ipa": "/pet/", "start": 0.0, "end": 4.1, "image": "series/sing-with-lulu/06-pets-farm/word-pet.jpg"}, {"en": "cute", "zh": "可爱的", "ipa": "/kjuːt/", "start": 4.1, "end": 7.9, "image": "series/sing-with-lulu/06-pets-farm/word-cute.jpg"}, {"en": "cat", "zh": "猫", "ipa": "/kæt/", "start": 7.9, "end": 14.9, "image": "series/sing-with-lulu/06-pets-farm/word-cat.jpg"}, {"en": "farm", "zh": "农场", "ipa": "/fɑːm/", "start": 21.3, "end": 28.6, "image": "series/sing-with-lulu/06-pets-farm/word-farm.jpg"}, {"en": "dog", "zh": "狗", "ipa": "/dɒɡ/", "start": 28.6, "end": 35.8, "image": "series/sing-with-lulu/06-pets-farm/word-dog.jpg"}, {"en": "fish", "zh": "鱼", "ipa": "/fɪʃ/", "start": 35.8, "end": 42.2, "image": "series/sing-with-lulu/06-pets-farm/word-fish.jpg"}, {"en": "bird", "zh": "鸟", "ipa": "/bɜːd/", "start": 42.2, "end": 49.2, "image": "series/sing-with-lulu/06-pets-farm/word-bird.jpg"}, {"en": "rabbit", "zh": "兔子", "ipa": "/ˈræbɪt/", "start": 49.2, "end": 52.7, "image": "series/sing-with-lulu/06-pets-farm/word-rabbit.jpg"}, {"en": "duck", "zh": "鸭子", "ipa": "/dʌk/", "start": 52.7, "end": 56.0, "image": "series/sing-with-lulu/06-pets-farm/word-duck.jpg"}], "spell": [{"w": "pet", "zh": "宠物", "image": "series/sing-with-lulu/06-pets-farm/word-pet.jpg", "start": 0.0, "end": 4.1, "lyric": "I have a pet, I have a pet,"}, {"w": "cute", "zh": "可爱的", "image": "series/sing-with-lulu/06-pets-farm/word-cute.jpg", "start": 4.1, "end": 7.9, "lyric": "A cute, cute pet!"}, {"w": "cat", "zh": "猫", "image": "series/sing-with-lulu/06-pets-farm/word-cat.jpg", "start": 7.9, "end": 14.9, "lyric": "Cat, cat, a cute cat,"}, {"w": "farm", "zh": "农场", "image": "series/sing-with-lulu/06-pets-farm/word-farm.jpg", "start": 21.3, "end": 28.6, "lyric": "On the farm, on the farm,"}, {"w": "dog", "zh": "狗", "image": "series/sing-with-lulu/06-pets-farm/word-dog.jpg", "start": 28.6, "end": 35.8, "lyric": "Dog, dog, a cute dog,"}, {"w": "fish", "zh": "鱼", "image": "series/sing-with-lulu/06-pets-farm/word-fish.jpg", "start": 35.8, "end": 42.2, "lyric": "Fish, fish, a cute fish,"}, {"w": "bird", "zh": "鸟", "image": "series/sing-with-lulu/06-pets-farm/word-bird.jpg", "start": 42.2, "end": 49.2, "lyric": "Bird, bird, I see a bird,"}, {"w": "rabbit", "zh": "兔子", "image": "series/sing-with-lulu/06-pets-farm/word-rabbit.jpg", "start": 49.2, "end": 52.7, "lyric": "Rabbit, rabbit, I see a rabbit,"}, {"w": "duck", "zh": "鸭子", "image": "series/sing-with-lulu/06-pets-farm/word-duck.jpg", "start": 52.7, "end": 56.0, "lyric": "Duck, duck, a duck on the farm!"}], "game": false}, {"id": "lulu-07", "series": "sing-with-lulu", "unit": "首", "no": 7, "color": {"en": "My Body", "zh": "我的身体", "hex": "#D93A3A"}, "title": {"en": "My Body", "zh": "我的身体"}, "landscape": true, "duration": 110.6, "video": "", "videoWide": "", "audio": "series/sing-with-lulu/07-my-body/07-my-body.mp3", "cover": "series/sing-with-lulu/07-my-body/cover.jpg", "poster": "series/sing-with-lulu/07-my-body/cover.jpg", "lyrics": [{"start": 2.8, "end": 5.6, "en": "Eye, eye, this is my eye,", "zh": "眼睛，眼睛，这是我的眼睛，"}, {"start": 5.6, "end": 12.3, "en": "I have two eyes, I have two eyes.", "zh": "我有两只眼睛，我有两只眼睛。"}, {"start": 13.1, "end": 16.0, "en": "Ear, ear, this is my ear,", "zh": "耳朵，耳朵，这是我的耳朵，"}, {"start": 16.0, "end": 22.9, "en": "I have two ears, I have two ears.", "zh": "我有两只耳朵，我有两只耳朵。"}, {"start": 22.9, "end": 27.5, "en": "I have, I have, look at me,", "zh": "我有，我有，看看我，"}, {"start": 27.5, "end": 32.3, "en": "I have two eyes, I have two ears.", "zh": "我有两只眼睛，我有两只耳朵。"}, {"start": 32.9, "end": 38.4, "en": "I have two hands, I have two arms,", "zh": "我有两只手，我有两条胳膊，"}, {"start": 38.4, "end": 44.9, "en": "I smile, I listen, I have them all!", "zh": "我会笑，我会听，我全都有！"}, {"start": 46.7, "end": 50.0, "en": "Hand, hand, this is my hand,", "zh": "手，手，这是我的手，"}, {"start": 50.0, "end": 56.5, "en": "I have two hands, I have two hands.", "zh": "我有两只手，我有两只手。"}, {"start": 56.5, "end": 60.3, "en": "Arm, arm, this is my arm,", "zh": "胳膊，胳膊，这是我的胳膊，"}, {"start": 60.3, "end": 67.6, "en": "I have two arms, I have two arms.", "zh": "我有两条胳膊，我有两条胳膊。"}, {"start": 67.6, "end": 70.5, "en": "Mouth, mouth, this is my mouth,", "zh": "嘴巴，嘴巴，这是我的嘴巴，"}, {"start": 70.5, "end": 75.7, "en": "I have a mouth, I smile, I smile.", "zh": "我有嘴巴，我笑，我笑。"}, {"start": 76.5, "end": 82.2, "en": "Listen, listen, I listen, I listen,", "zh": "听，听，我在听，我在听，"}, {"start": 82.2, "end": 87.8, "en": "I listen with my ear, my ear.", "zh": "我用耳朵听，用耳朵听。"}, {"start": 89.0, "end": 92.5, "en": "I have, I have, look at me,", "zh": "我有，我有，看看我，"}, {"start": 92.5, "end": 97.1, "en": "I have two eyes, I have two ears.", "zh": "我有两只眼睛，我有两只耳朵。"}, {"start": 97.7, "end": 103.3, "en": "I have two hands, I have two arms,", "zh": "我有两只手，我有两条胳膊，"}, {"start": 103.3, "end": 109.4, "en": "I smile, I listen, I have them all!", "zh": "我会笑，我会听，我全都有！"}], "words": [{"en": "eye", "zh": "眼睛", "ipa": "/aɪ/", "start": 2.8, "end": 13.1, "image": "series/sing-with-lulu/07-my-body/word-eye.jpg"}, {"en": "ear", "zh": "耳朵", "ipa": "/ɪə(r)/", "start": 13.1, "end": 22.9, "image": "series/sing-with-lulu/07-my-body/word-ear.jpg"}, {"en": "have", "zh": "有", "ipa": "/hæv/", "start": 22.9, "end": 32.9, "image": "series/sing-with-lulu/07-my-body/word-have.jpg"}, {"en": "hand", "zh": "手", "ipa": "/hænd/", "start": 32.9, "end": 38.4, "image": "series/sing-with-lulu/07-my-body/word-hand.jpg"}, {"en": "listen", "zh": "听", "ipa": "/ˈlɪsn/", "start": 38.4, "end": 44.9, "image": "series/sing-with-lulu/07-my-body/word-listen.jpg"}, {"en": "arm", "zh": "胳膊", "ipa": "/ɑːm/", "start": 56.5, "end": 67.6, "image": "series/sing-with-lulu/07-my-body/word-arm.jpg"}, {"en": "mouth", "zh": "嘴巴", "ipa": "/maʊθ/", "start": 67.6, "end": 70.5, "image": "series/sing-with-lulu/07-my-body/word-mouth.jpg"}, {"en": "smile", "zh": "微笑", "ipa": "/smaɪl/", "start": 70.5, "end": 75.7, "image": "series/sing-with-lulu/07-my-body/word-smile.jpg"}], "spell": [{"w": "eye", "zh": "眼睛", "image": "series/sing-with-lulu/07-my-body/word-eye.jpg", "start": 2.8, "end": 13.1, "lyric": "Eye, eye, this is my eye,"}, {"w": "ear", "zh": "耳朵", "image": "series/sing-with-lulu/07-my-body/word-ear.jpg", "start": 13.1, "end": 22.9, "lyric": "Ear, ear, this is my ear,"}, {"w": "have", "zh": "有", "image": "series/sing-with-lulu/07-my-body/word-have.jpg", "start": 22.9, "end": 32.9, "lyric": "I have, I have, look at me,"}, {"w": "hand", "zh": "手", "image": "series/sing-with-lulu/07-my-body/word-hand.jpg", "start": 32.9, "end": 38.4, "lyric": "I have two hands, I have two arms,"}, {"w": "listen", "zh": "听", "image": "series/sing-with-lulu/07-my-body/word-listen.jpg", "start": 38.4, "end": 44.9, "lyric": "I smile, I listen, I have them all!"}, {"w": "arm", "zh": "胳膊", "image": "series/sing-with-lulu/07-my-body/word-arm.jpg", "start": 56.5, "end": 67.6, "lyric": "Arm, arm, this is my arm,"}, {"w": "mouth", "zh": "嘴巴", "image": "series/sing-with-lulu/07-my-body/word-mouth.jpg", "start": 67.6, "end": 70.5, "lyric": "Mouth, mouth, this is my mouth,"}, {"w": "smile", "zh": "微笑", "image": "series/sing-with-lulu/07-my-body/word-smile.jpg", "start": 70.5, "end": 75.7, "lyric": "I have a mouth, I smile, I smile."}], "game": false}, {"id": "lulu-08", "series": "sing-with-lulu", "unit": "首", "no": 8, "color": {"en": "Fruit and Cake", "zh": "水果和蛋糕", "hex": "#D93A3A"}, "title": {"en": "Fruit and Cake", "zh": "水果和蛋糕"}, "landscape": true, "duration": 78.4, "video": "", "videoWide": "", "audio": "series/sing-with-lulu/08-fruit-cake/08-fruit-cake.mp3", "cover": "series/sing-with-lulu/08-fruit-cake/cover.jpg", "poster": "series/sing-with-lulu/08-fruit-cake/cover.jpg", "lyrics": [{"start": 1.6, "end": 4.9, "en": "Apple, apple, I eat an apple,", "zh": "苹果，苹果，我吃苹果，"}, {"start": 4.9, "end": 8.4, "en": "Eat, eat, I eat an apple.", "zh": "吃，吃，我吃苹果。"}, {"start": 8.5, "end": 11.7, "en": "Banana, banana, I eat a banana,", "zh": "香蕉，香蕉，我吃香蕉，"}, {"start": 12.2, "end": 15.3, "en": "Eat, eat, I eat a banana.", "zh": "吃，吃，我吃香蕉。"}, {"start": 15.6, "end": 18.7, "en": "I like, I like, I like them all,", "zh": "我喜欢，我喜欢，我全都喜欢，"}, {"start": 19.1, "end": 22.1, "en": "I like to eat, I like to eat!", "zh": "我喜欢吃，我喜欢吃！"}, {"start": 22.1, "end": 25.5, "en": "Give me some, give me some,", "zh": "给我一些，给我一些，"}, {"start": 25.5, "end": 28.8, "en": "Share, share, share with me!", "zh": "分享，分享，和我分享！"}, {"start": 28.8, "end": 32.3, "en": "Grapes, grapes, I eat some grapes,", "zh": "葡萄，葡萄，我吃一些葡萄，"}, {"start": 32.3, "end": 36.0, "en": "Eat, eat, I eat some grapes.", "zh": "吃，吃，我吃一些葡萄。"}, {"start": 36.0, "end": 39.6, "en": "Cake, cake, I eat some cake,", "zh": "蛋糕，蛋糕，我吃一些蛋糕，"}, {"start": 39.6, "end": 42.7, "en": "Eat, eat, I eat some cake.", "zh": "吃，吃，我吃一些蛋糕。"}, {"start": 42.7, "end": 46.2, "en": "Give me an apple, give me some cake,", "zh": "给我一个苹果，给我一些蛋糕，"}, {"start": 46.2, "end": 48.3, "en": "Give, give, give me some.", "zh": "给，给，给我一些。"}, {"start": 49.6, "end": 53.0, "en": "Share the banana, share the grapes,", "zh": "分享香蕉，分享葡萄，"}, {"start": 53.0, "end": 56.5, "en": "Share, share, I can share.", "zh": "分享，分享，我会分享。"}, {"start": 56.5, "end": 60.1, "en": "I like, I like, I like them all,", "zh": "我喜欢，我喜欢，我全都喜欢，"}, {"start": 60.1, "end": 63.6, "en": "I like to eat, I like to eat!", "zh": "我喜欢吃，我喜欢吃！"}, {"start": 63.6, "end": 66.7, "en": "Give me some, give me some,", "zh": "给我一些，给我一些，"}, {"start": 67.3, "end": 70.3, "en": "Share, share, share with me!", "zh": "分享，分享，和我分享！"}], "words": [{"en": "apple", "zh": "苹果", "ipa": "/ˈæpl/", "start": 1.6, "end": 4.9, "image": "series/sing-with-lulu/08-fruit-cake/word-apple.jpg"}, {"en": "eat", "zh": "吃", "ipa": "/iːt/", "start": 4.9, "end": 8.5, "image": "series/sing-with-lulu/08-fruit-cake/word-eat.jpg"}, {"en": "banana", "zh": "香蕉", "ipa": "/bəˈnɑːnə/", "start": 8.5, "end": 15.6, "image": "series/sing-with-lulu/08-fruit-cake/word-banana.jpg"}, {"en": "like", "zh": "喜欢", "ipa": "/laɪk/", "start": 15.6, "end": 22.1, "image": "series/sing-with-lulu/08-fruit-cake/word-like.jpg"}, {"en": "give", "zh": "给", "ipa": "/ɡɪv/", "start": 22.1, "end": 25.5, "image": "series/sing-with-lulu/08-fruit-cake/word-give.jpg"}, {"en": "share", "zh": "分享", "ipa": "/ʃeə(r)/", "start": 25.5, "end": 28.8, "image": "series/sing-with-lulu/08-fruit-cake/word-share.jpg"}, {"en": "grape", "zh": "葡萄", "ipa": "/ɡreɪp/", "start": 28.8, "end": 36.0, "image": "series/sing-with-lulu/08-fruit-cake/word-grape.jpg"}, {"en": "cake", "zh": "蛋糕", "ipa": "/keɪk/", "start": 36.0, "end": 42.7, "image": "series/sing-with-lulu/08-fruit-cake/word-cake.jpg"}, {"en": "some", "zh": "一些", "ipa": "/sʌm/", "start": 42.7, "end": 48.3, "image": "series/sing-with-lulu/08-fruit-cake/word-some.jpg"}], "spell": [{"w": "apple", "zh": "苹果", "image": "series/sing-with-lulu/08-fruit-cake/word-apple.jpg", "start": 1.6, "end": 4.9, "lyric": "Apple, apple, I eat an apple,"}, {"w": "eat", "zh": "吃", "image": "series/sing-with-lulu/08-fruit-cake/word-eat.jpg", "start": 4.9, "end": 8.5, "lyric": "Eat, eat, I eat an apple."}, {"w": "banana", "zh": "香蕉", "image": "series/sing-with-lulu/08-fruit-cake/word-banana.jpg", "start": 8.5, "end": 15.6, "lyric": "Banana, banana, I eat a banana,"}, {"w": "like", "zh": "喜欢", "image": "series/sing-with-lulu/08-fruit-cake/word-like.jpg", "start": 15.6, "end": 22.1, "lyric": "I like, I like, I like them all,"}, {"w": "give", "zh": "给", "image": "series/sing-with-lulu/08-fruit-cake/word-give.jpg", "start": 22.1, "end": 25.5, "lyric": "Give me some, give me some,"}, {"w": "share", "zh": "分享", "image": "series/sing-with-lulu/08-fruit-cake/word-share.jpg", "start": 25.5, "end": 28.8, "lyric": "Share, share, share with me!"}, {"w": "grape", "zh": "葡萄", "image": "series/sing-with-lulu/08-fruit-cake/word-grape.jpg", "start": 28.8, "end": 36.0, "lyric": "Grapes, grapes, I eat some grapes,"}, {"w": "cake", "zh": "蛋糕", "image": "series/sing-with-lulu/08-fruit-cake/word-cake.jpg", "start": 36.0, "end": 42.7, "lyric": "Cake, cake, I eat some cake,"}, {"w": "some", "zh": "一些", "image": "series/sing-with-lulu/08-fruit-cake/word-some.jpg", "start": 42.7, "end": 48.3, "lyric": "Give me an apple, give me some cake,"}], "game": false}, {"id": "lulu-09", "series": "sing-with-lulu", "unit": "首", "no": 9, "color": {"en": "In the Garden", "zh": "花园和大海", "hex": "#D93A3A"}, "title": {"en": "In the Garden", "zh": "花园和大海"}, "landscape": true, "duration": 96.0, "video": "", "videoWide": "", "audio": "series/sing-with-lulu/09-in-the-garden/09-in-the-garden.mp3", "cover": "series/sing-with-lulu/09-in-the-garden/cover.jpg", "poster": "series/sing-with-lulu/09-in-the-garden/cover.jpg", "lyrics": [{"start": 0.0, "end": 5.5, "en": "In the garden, in the garden,", "zh": "在花园里，在花园里，"}, {"start": 5.6, "end": 10.2, "en": "Flower, flower, I see a flower.", "zh": "花，花，我看见一朵花。"}, {"start": 10.8, "end": 14.9, "en": "Grass, grass, I see the grass,", "zh": "草，草，我看见草，"}, {"start": 15.3, "end": 19.5, "en": "A flower in the garden grass.", "zh": "花园草地上有一朵花。"}, {"start": 20.5, "end": 24.4, "en": "Sun and tree, sun and tree,", "zh": "太阳和树，太阳和树，"}, {"start": 24.9, "end": 29.1, "en": "I see the sun, I see a tree!", "zh": "我看见太阳，我看见一棵树！"}, {"start": 29.1, "end": 34.2, "en": "Water, water, I see water,", "zh": "水，水，我看见水，"}, {"start": 34.2, "end": 39.1, "en": "Sun and tree and water!", "zh": "太阳、树和水！"}, {"start": 39.1, "end": 43.4, "en": "Plant, plant, I see a plant,", "zh": "植物，植物，我看见一棵植物，"}, {"start": 43.4, "end": 48.4, "en": "A plant, a plant, in the garden.", "zh": "一棵植物，一棵植物，在花园里。"}, {"start": 48.4, "end": 52.6, "en": "Tree, tree, under the tree,", "zh": "树，树，在树下，"}, {"start": 52.6, "end": 57.6, "en": "The plant and the tree in the garden.", "zh": "植物和树都在花园里。"}, {"start": 57.6, "end": 62.1, "en": "Sea, sea, I see the sea,", "zh": "大海，大海，我看见大海，"}, {"start": 62.2, "end": 67.0, "en": "The sea, the sea, I like the sea.", "zh": "大海，大海，我喜欢大海。"}, {"start": 67.6, "end": 71.5, "en": "Air, air, I like the air,", "zh": "空气，空气，我喜欢空气，"}, {"start": 71.7, "end": 76.0, "en": "The air, the air, by the sea!", "zh": "空气，空气，在海边！"}, {"start": 76.6, "end": 80.6, "en": "Sun and tree, sun and tree,", "zh": "太阳和树，太阳和树，"}, {"start": 81.3, "end": 85.2, "en": "I see the sun, I see a tree!", "zh": "我看见太阳，我看见一棵树！"}, {"start": 85.2, "end": 90.2, "en": "Water, water, I see water,", "zh": "水，水，我看见水，"}, {"start": 90.2, "end": 94.8, "en": "Sun and tree and water!", "zh": "太阳、树和水！"}], "words": [{"en": "garden", "zh": "花园", "ipa": "/ˈɡɑːdn/", "start": 0.0, "end": 5.6, "image": "series/sing-with-lulu/09-in-the-garden/word-garden.jpg"}, {"en": "flower", "zh": "花", "ipa": "/ˈflaʊə(r)/", "start": 5.6, "end": 10.8, "image": "series/sing-with-lulu/09-in-the-garden/word-flower.jpg"}, {"en": "grass", "zh": "草", "ipa": "/ɡrɑːs/", "start": 10.8, "end": 20.5, "image": "series/sing-with-lulu/09-in-the-garden/word-grass.jpg"}, {"en": "tree", "zh": "树", "ipa": "/triː/", "start": 20.5, "end": 29.1, "image": "series/sing-with-lulu/09-in-the-garden/word-tree.jpg"}, {"en": "water", "zh": "水", "ipa": "/ˈwɔːtə(r)/", "start": 29.1, "end": 39.1, "image": "series/sing-with-lulu/09-in-the-garden/word-water.jpg"}, {"en": "plant", "zh": "植物", "ipa": "/plɑːnt/", "start": 39.1, "end": 48.4, "image": "series/sing-with-lulu/09-in-the-garden/word-plant.jpg"}, {"en": "sea", "zh": "大海", "ipa": "/siː/", "start": 57.6, "end": 67.6, "image": "series/sing-with-lulu/09-in-the-garden/word-sea.jpg"}, {"en": "air", "zh": "空气", "ipa": "/eə(r)/", "start": 67.6, "end": 76.6, "image": "series/sing-with-lulu/09-in-the-garden/word-air.jpg"}, {"en": "sun", "zh": "太阳", "ipa": "/sʌn/", "start": 76.6, "end": 85.2, "image": "series/sing-with-lulu/09-in-the-garden/word-sun.jpg"}], "spell": [{"w": "garden", "zh": "花园", "image": "series/sing-with-lulu/09-in-the-garden/word-garden.jpg", "start": 0.0, "end": 5.6, "lyric": "In the garden, in the garden,"}, {"w": "flower", "zh": "花", "image": "series/sing-with-lulu/09-in-the-garden/word-flower.jpg", "start": 5.6, "end": 10.8, "lyric": "Flower, flower, I see a flower."}, {"w": "grass", "zh": "草", "image": "series/sing-with-lulu/09-in-the-garden/word-grass.jpg", "start": 10.8, "end": 20.5, "lyric": "Grass, grass, I see the grass,"}, {"w": "tree", "zh": "树", "image": "series/sing-with-lulu/09-in-the-garden/word-tree.jpg", "start": 20.5, "end": 29.1, "lyric": "Sun and tree, sun and tree,"}, {"w": "water", "zh": "水", "image": "series/sing-with-lulu/09-in-the-garden/word-water.jpg", "start": 29.1, "end": 39.1, "lyric": "Water, water, I see water,"}, {"w": "plant", "zh": "植物", "image": "series/sing-with-lulu/09-in-the-garden/word-plant.jpg", "start": 39.1, "end": 48.4, "lyric": "Plant, plant, I see a plant,"}, {"w": "sea", "zh": "大海", "image": "series/sing-with-lulu/09-in-the-garden/word-sea.jpg", "start": 57.6, "end": 67.6, "lyric": "Sea, sea, I see the sea,"}, {"w": "air", "zh": "空气", "image": "series/sing-with-lulu/09-in-the-garden/word-air.jpg", "start": 67.6, "end": 76.6, "lyric": "Air, air, I like the air,"}, {"w": "sun", "zh": "太阳", "image": "series/sing-with-lulu/09-in-the-garden/word-sun.jpg", "start": 76.6, "end": 85.2, "lyric": "Sun and tree, sun and tree,"}], "game": false}, {"id": "lulu-10", "series": "sing-with-lulu", "unit": "首", "no": 10, "color": {"en": "School and Friends", "zh": "学校和朋友", "hex": "#D93A3A"}, "title": {"en": "School and Friends", "zh": "学校和朋友"}, "landscape": true, "duration": 74.4, "video": "", "videoWide": "", "audio": "series/sing-with-lulu/10-school-friends/10-school-friends.mp3", "cover": "series/sing-with-lulu/10-school-friends/cover.jpg", "poster": "series/sing-with-lulu/10-school-friends/cover.jpg", "lyrics": [{"start": 1.5, "end": 6.1, "en": "I go to school, I go to school,", "zh": "我去上学，我去上学，"}, {"start": 6.4, "end": 9.4, "en": "Go, go, I go to school.", "zh": "去，去，我去上学。"}, {"start": 9.9, "end": 12.8, "en": "A new school, a new school,", "zh": "新学校，新学校，"}, {"start": 13.0, "end": 16.4, "en": "I go to my new school.", "zh": "我去我的新学校。"}, {"start": 16.4, "end": 20.0, "en": "You are my friend, my good friend,", "zh": "你是我的朋友，我的好朋友，"}, {"start": 20.0, "end": 22.8, "en": "A good, good, good friend!", "zh": "好，好，好朋友！"}, {"start": 22.8, "end": 27.3, "en": "Say my name, say my name,", "zh": "叫我的名字，叫我的名字，"}, {"start": 27.3, "end": 30.1, "en": "Say, say, say my name!", "zh": "说，说，说出我的名字！"}, {"start": 30.1, "end": 34.4, "en": "Good morning, Miss, good morning, Miss,", "zh": "老师早上好，老师早上好，"}, {"start": 34.4, "end": 37.6, "en": "Miss, Miss, good morning, Miss.", "zh": "老师，老师，早上好。"}, {"start": 37.6, "end": 41.5, "en": "My name, my name, this is my name,", "zh": "我的名字，我的名字，这是我的名字，"}, {"start": 41.5, "end": 45.1, "en": "Miss, Miss, this is my name.", "zh": "老师，老师，这是我的名字。"}, {"start": 45.1, "end": 48.6, "en": "Help, help, I can help,", "zh": "帮助，帮助，我会帮忙，"}, {"start": 48.6, "end": 51.8, "en": "Help my friend, help my friend.", "zh": "帮我的朋友，帮我的朋友。"}, {"start": 51.8, "end": 55.3, "en": "Be nice, be nice, a nice friend,", "zh": "友好，友好，做个友好的朋友，"}, {"start": 55.3, "end": 59.1, "en": "Nice, nice, be nice to me.", "zh": "友好，友好，对我友好。"}, {"start": 59.1, "end": 62.5, "en": "You are my friend, my good friend,", "zh": "你是我的朋友，我的好朋友，"}, {"start": 62.5, "end": 65.9, "en": "A good, good friend at school!", "zh": "学校里的好，好朋友！"}, {"start": 65.9, "end": 69.5, "en": "Say my name, say my name,", "zh": "叫我的名字，叫我的名字，"}, {"start": 69.6, "end": 73.1, "en": "Go to school, go to school!", "zh": "去上学，去上学！"}], "words": [{"en": "go", "zh": "去", "ipa": "/ɡəʊ/", "start": 1.5, "end": 9.9, "image": "series/sing-with-lulu/10-school-friends/word-go.jpg"}, {"en": "new", "zh": "新的", "ipa": "/njuː/", "start": 9.9, "end": 16.4, "image": "series/sing-with-lulu/10-school-friends/word-new.jpg"}, {"en": "friend", "zh": "朋友", "ipa": "/frend/", "start": 16.4, "end": 20.0, "image": "series/sing-with-lulu/10-school-friends/word-friend.jpg"}, {"en": "good", "zh": "好的", "ipa": "/ɡʊd/", "start": 20.0, "end": 22.8, "image": "series/sing-with-lulu/10-school-friends/word-good.jpg"}, {"en": "say", "zh": "说", "ipa": "/seɪ/", "start": 22.8, "end": 27.3, "image": "series/sing-with-lulu/10-school-friends/word-say.jpg"}, {"en": "name", "zh": "名字", "ipa": "/neɪm/", "start": 27.3, "end": 30.1, "image": "series/sing-with-lulu/10-school-friends/word-name.jpg"}, {"en": "Miss", "zh": "老师（女士）", "ipa": "/mɪs/", "start": 30.1, "end": 37.6, "image": "series/sing-with-lulu/10-school-friends/word-miss.jpg"}, {"en": "help", "zh": "帮助", "ipa": "/help/", "start": 45.1, "end": 51.8, "image": "series/sing-with-lulu/10-school-friends/word-help.jpg"}, {"en": "nice", "zh": "友好的", "ipa": "/naɪs/", "start": 51.8, "end": 59.1, "image": "series/sing-with-lulu/10-school-friends/word-nice.jpg"}, {"en": "school", "zh": "学校", "ipa": "/skuːl/", "start": 62.5, "end": 65.9, "image": "series/sing-with-lulu/10-school-friends/word-school.jpg"}], "spell": [{"w": "go", "zh": "去", "image": "series/sing-with-lulu/10-school-friends/word-go.jpg", "start": 1.5, "end": 9.9, "lyric": "I go to school, I go to school,"}, {"w": "new", "zh": "新的", "image": "series/sing-with-lulu/10-school-friends/word-new.jpg", "start": 9.9, "end": 16.4, "lyric": "A new school, a new school,"}, {"w": "friend", "zh": "朋友", "image": "series/sing-with-lulu/10-school-friends/word-friend.jpg", "start": 16.4, "end": 20.0, "lyric": "You are my friend, my good friend,"}, {"w": "good", "zh": "好的", "image": "series/sing-with-lulu/10-school-friends/word-good.jpg", "start": 20.0, "end": 22.8, "lyric": "A good, good, good friend!"}, {"w": "say", "zh": "说", "image": "series/sing-with-lulu/10-school-friends/word-say.jpg", "start": 22.8, "end": 27.3, "lyric": "Say my name, say my name,"}, {"w": "name", "zh": "名字", "image": "series/sing-with-lulu/10-school-friends/word-name.jpg", "start": 27.3, "end": 30.1, "lyric": "Say, say, say my name!"}, {"w": "Miss", "zh": "老师（女士）", "image": "series/sing-with-lulu/10-school-friends/word-miss.jpg", "start": 30.1, "end": 37.6, "lyric": "Good morning, Miss, good morning, Miss,"}, {"w": "help", "zh": "帮助", "image": "series/sing-with-lulu/10-school-friends/word-help.jpg", "start": 45.1, "end": 51.8, "lyric": "Help, help, I can help,"}, {"w": "nice", "zh": "友好的", "image": "series/sing-with-lulu/10-school-friends/word-nice.jpg", "start": 51.8, "end": 59.1, "lyric": "Be nice, be nice, a nice friend,"}, {"w": "school", "zh": "学校", "image": "series/sing-with-lulu/10-school-friends/word-school.jpg", "start": 62.5, "end": 65.9, "lyric": "A good, good friend at school!"}], "game": false}, {"id": "lulu-11", "series": "sing-with-lulu", "unit": "首", "no": 11, "color": {"en": "I Can Do It", "zh": "我能行", "hex": "#D93A3A"}, "title": {"en": "I Can Do It", "zh": "我能行"}, "landscape": true, "duration": 73.4, "video": "", "videoWide": "", "audio": "series/sing-with-lulu/11-i-can-do-it/11-i-can-do-it.mp3", "cover": "series/sing-with-lulu/11-i-can-do-it/cover.jpg", "poster": "series/sing-with-lulu/11-i-can-do-it/cover.jpg", "lyrics": [{"start": 2.4, "end": 4.4, "en": "I can, I can, I can draw,", "zh": "我能，我能，我会画，"}, {"start": 4.6, "end": 8.0, "en": "Draw, draw, I can draw.", "zh": "画，画，我会画。"}, {"start": 8.2, "end": 11.4, "en": "I can, I can, I can cut,", "zh": "我能，我能，我会剪，"}, {"start": 12.1, "end": 15.1, "en": "Cut, cut, I can cut.", "zh": "剪，剪，我会剪。"}, {"start": 15.9, "end": 17.8, "en": "I can make it big or small,", "zh": "我能把它做大或做小，"}, {"start": 18.7, "end": 21.4, "en": "Big, big, or small, small!", "zh": "大，大，或者小，小！"}, {"start": 22.6, "end": 25.0, "en": "I can make it tall, tall, tall,", "zh": "我能把它做得高高高，"}, {"start": 25.0, "end": 28.8, "en": "I can run fast, fast, fast!", "zh": "我能跑得快快快！"}, {"start": 29.8, "end": 36.9, "en": "I can make, I can make,", "zh": "我会做，我会做，"}, {"start": 37.0, "end": 37.9, "en": "Make, make, I can make.", "zh": "做，做，我会做。"}, {"start": 37.9, "end": 40.4, "en": "I need, I need, I need to make,", "zh": "我需要，我需要，我需要做，"}, {"start": 40.4, "end": 44.0, "en": "Need, need, I need to make.", "zh": "需要，需要，我需要做。"}, {"start": 44.2, "end": 47.4, "en": "Draw a big tree, cut a small one,", "zh": "画一棵大树，剪一棵小树，"}, {"start": 47.7, "end": 50.4, "en": "Make a tall one, then run fast!", "zh": "做一个高的，再快快跑！"}, {"start": 50.4, "end": 54.1, "en": "I can draw, I can cut,", "zh": "我会画，我会剪，"}, {"start": 54.4, "end": 58.2, "en": "I can make what I need!", "zh": "我能做出我需要的！"}, {"start": 58.2, "end": 60.9, "en": "I can make it big or small,", "zh": "我能把它做大或做小，"}, {"start": 61.8, "end": 64.5, "en": "Big, big, or small, small!", "zh": "大，大，或者小，小！"}, {"start": 66.5, "end": 68.4, "en": "I can make it tall, tall, tall,", "zh": "我能把它做得高高高，"}, {"start": 68.9, "end": 71.9, "en": "I can run fast, fast, fast!", "zh": "我能跑得快快快！"}], "words": [{"en": "draw", "zh": "画", "ipa": "/drɔː/", "start": 2.4, "end": 8.2, "image": "series/sing-with-lulu/11-i-can-do-it/word-draw.jpg"}, {"en": "cut", "zh": "剪／切", "ipa": "/kʌt/", "start": 8.2, "end": 15.9, "image": "series/sing-with-lulu/11-i-can-do-it/word-cut.jpg"}, {"en": "make", "zh": "做", "ipa": "/meɪk/", "start": 15.9, "end": 18.7, "image": "series/sing-with-lulu/11-i-can-do-it/word-make.jpg"}, {"en": "big", "zh": "大的", "ipa": "/bɪɡ/", "start": 18.7, "end": 20.3, "image": "series/sing-with-lulu/11-i-can-do-it/word-big.jpg"}, {"en": "small", "zh": "小的", "ipa": "/smɔːl/", "start": 20.3, "end": 22.6, "image": "series/sing-with-lulu/11-i-can-do-it/word-small.jpg"}, {"en": "tall", "zh": "高的", "ipa": "/tɔːl/", "start": 22.6, "end": 29.8, "image": "series/sing-with-lulu/11-i-can-do-it/word-tall.jpg"}, {"en": "can", "zh": "能", "ipa": "/kæn/", "start": 29.8, "end": 37.9, "image": "series/sing-with-lulu/11-i-can-do-it/word-can.jpg"}, {"en": "need", "zh": "需要", "ipa": "/niːd/", "start": 37.9, "end": 44.0, "image": "series/sing-with-lulu/11-i-can-do-it/word-need.jpg"}, {"en": "fast", "zh": "快的", "ipa": "/fɑːst/", "start": 47.7, "end": 50.4, "image": "series/sing-with-lulu/11-i-can-do-it/word-fast.jpg"}], "spell": [{"w": "draw", "zh": "画", "image": "series/sing-with-lulu/11-i-can-do-it/word-draw.jpg", "start": 2.4, "end": 8.2, "lyric": "I can, I can, I can draw,"}, {"w": "cut", "zh": "剪／切", "image": "series/sing-with-lulu/11-i-can-do-it/word-cut.jpg", "start": 8.2, "end": 15.9, "lyric": "I can, I can, I can cut,"}, {"w": "make", "zh": "做", "image": "series/sing-with-lulu/11-i-can-do-it/word-make.jpg", "start": 15.9, "end": 18.7, "lyric": "I can make it big or small,"}, {"w": "big", "zh": "大的", "image": "series/sing-with-lulu/11-i-can-do-it/word-big.jpg", "start": 18.7, "end": 20.3, "lyric": "Big, big, or small, small!"}, {"w": "small", "zh": "小的", "image": "series/sing-with-lulu/11-i-can-do-it/word-small.jpg", "start": 20.3, "end": 22.6, "lyric": ""}, {"w": "tall", "zh": "高的", "image": "series/sing-with-lulu/11-i-can-do-it/word-tall.jpg", "start": 22.6, "end": 29.8, "lyric": "I can make it tall, tall, tall,"}, {"w": "can", "zh": "能", "image": "series/sing-with-lulu/11-i-can-do-it/word-can.jpg", "start": 29.8, "end": 37.9, "lyric": "I can make, I can make,"}, {"w": "need", "zh": "需要", "image": "series/sing-with-lulu/11-i-can-do-it/word-need.jpg", "start": 37.9, "end": 44.0, "lyric": "I need, I need, I need to make,"}, {"w": "fast", "zh": "快的", "image": "series/sing-with-lulu/11-i-can-do-it/word-fast.jpg", "start": 47.7, "end": 50.4, "lyric": "Make a tall one, then run fast!"}], "game": false}];
};
window.__MP__.modules["data/extras"] = function (require, module, exports) {
// 自动生成，请勿手改：python3 tools/build_miniprogram_data.py
module.exports = [
  {
    "en": "apple",
    "zh": "苹果",
    "color": {
      "en": "Red",
      "zh": "红色",
      "hex": "#E8352E"
    },
    "image": "game/apple.jpg"
  },
  {
    "en": "banana",
    "zh": "香蕉",
    "color": {
      "en": "Yellow",
      "zh": "黄色",
      "hex": "#E0A800"
    },
    "image": "game/banana.jpg"
  },
  {
    "en": "cloud",
    "zh": "白云",
    "color": {
      "en": "White",
      "zh": "白色",
      "hex": "#8FA9C8"
    },
    "image": "game/cloud.jpg"
  }
];

};
window.__MP__.modules["data/series"] = function (require, module, exports) {
module.exports = [{"id": "mimi-songs", "title": "Mimi 色彩英语", "host": "小猫画家 Mimi", "desc": "唱着儿歌认颜色、学英语", "hex": "#E8352E", "status": "live", "unit": "集", "avatar": ""}, {"id": "wanzhuan-secai", "title": "玩转色彩", "host": "颜色实验", "desc": "动手调颜料，看颜色怎么变", "hex": "#F07B1F", "status": "live", "unit": "课", "avatar": ""}, {"id": "coco-chameleon", "title": "Coco 变色龙看世界", "host": "变色龙 Coco", "desc": "跟着 Coco 发现身边的颜色", "hex": "#3BAA5C", "status": "live", "unit": "", "avatar": ""}, {"id": "sing-with-lulu", "title": "Sing with Lulu", "host": "穿红卫衣的 Lulu", "desc": "唱英文儿歌，学 107 个常用词", "hex": "#D93A3A", "status": "live", "unit": "首", "avatar": "series/sing-with-lulu/avatar.jpg"}];
};
window.__MP__.modules["data/version"] = function (require, module, exports) {
// 自动生成，请勿手改：python3 tools/build_miniprogram_data.py
// 打包进小程序的剧集版本；云端 data/catalog.json 比它新时用云端的
module.exports = "2026-12-13T04:25:52Z";

};
window.__MP__.modules["pages/favs/favs"] = function (require, module, exports) {
const store = require('../../utils/store');
const media = require('../../utils/media');

Page({
  data: { list: [] },
  onShow() {
    if (this.getTabBar) this.getTabBar().setData({ selected: 3 });
    this.render();
  },
  render() {
    const order = store.getFavs();
    const eps = order.map((id) => store.getEpisode(id)).filter(Boolean);
    const make = (u) => eps.map((e) => ({
      id: e.id, no: e.no, color: e.color, title: e.title, cover: u[e.cover] || '',
      fav: true, free: store.isFree(e), locked: store.isLocked(e)
    }));
    this.setData({ list: make({}) });
    media.resolve(eps.map((e) => e.cover)).then((u) => this.setData({ list: make(u) }));
  },
  onFav(e) {
    store.toggleFav(e.detail.id);
    this.render();
  }
});

};
window.__MP__.modules["pages/game-find/game-find"] = function (require, module, exports) {
const config = require('../../config');
const AUDIO_ONLY = !!config.AUDIO_ONLY;
const SEE = AUDIO_ONLY ? '听' : '看'; // 不放视频的版本说「听全集」
const store = require('../../utils/store');
const media = require('../../utils/media');
const games = require('../../utils/games');
const clip = require('../../utils/clip');
const stars = require('../../utils/stars');

const ROUNDS = 5;

Page({
  data: { audioOnly: AUDIO_ONLY, see: SEE, round: 0, total: ROUNDS, dots: [], q: null, options: [], picked: -1, shake: -1, finished: false, score: 0, empty: false },
  onLoad() {
    this.pool = store.gameItems();
    this.learned = store.gameColors().map((c) => c.en);
    // 颜色提示语音：Mimi 用「Red, red, I see red!」；没有的话（Coco）用该颜色物品那一句
    this.colorClips = {};
    store.spellWords().forEach((s) => {
      if (s.w === s.color.en.toLowerCase()) this.colorClips[s.color.en] = s;
    });
    this.pool.forEach((it) => {
      if (it.color && !this.colorClips[it.color.en]) this.colorClips[it.color.en] = it;
    });
    this.start();
  },
  onUnload() {
    clip.stop(true);
  },
  start() {
    this.setData({ round: 0, score: 0, finished: false });
    this.next();
  },
  next() {
    const r = games.findRound(this.pool, this.learned, this.q && this.q.color.en);
    if (!r) {
      this.setData({ empty: true });
      return;
    }
    this.q = r;
    const round = this.data.round + 1;
    const make = (u) => r.options.map((o) => ({ en: o.en, zh: o.zh, img: u[o.image] || '', right: o === r.answer }));
    this.setData({
      round,
      dots: Array.from({ length: ROUNDS }, (_, i) => i < round),
      q: { en: r.color.en.toUpperCase(), zh: r.color.zh, hex: r.color.hex },
      options: make({}),
      picked: -1,
      shake: -1
    });
    const cc = this.colorClips[r.color.en];
    const paths = r.options.map((o) => o.image).concat(cc ? [cc.audio] : []).concat(r.answer.audio ? [r.answer.audio] : []);
    media.resolve(paths).then((u) => {
      this.urls = u;
      this.setData({ options: make(u) });
      this.say();
    });
  },
  say() {
    const cc = this.q && this.colorClips[this.q.color.en];
    if (cc && this.urls) clip.play(this.urls[cc.audio], cc.start, cc.end);
  },
  pick(e) {
    if (this.data.picked !== -1) return;
    const i = e.currentTarget.dataset.i;
    const o = this.data.options[i];
    if (o.right) {
      const a = this.q.answer;
      this.setData({ picked: i, score: this.data.score + 1 });
      if (a.audio && this.urls) clip.play(this.urls[a.audio], a.start, a.end);
    } else {
      this.setData({ shake: i });
      setTimeout(() => this.setData({ shake: -1 }), 400);
    }
  },
  goOn() {
    clip.stop(true);
    if (this.data.round >= ROUNDS) {
      stars.add(this.data.score >= ROUNDS ? 3 : 2);
      this.setData({ finished: true });
    } else {
      this.next();
    }
  },
  again() {
    this.q = null;
    this.start();
  },
  back() {
    wx.navigateBack();
  }
});

};
window.__MP__.modules["pages/game-match/game-match"] = function (require, module, exports) {
const config = require('../../config');
const AUDIO_ONLY = !!config.AUDIO_ONLY;
const SEE = AUDIO_ONLY ? '听' : '看'; // 不放视频的版本说「听全集」
const store = require('../../utils/store');
const media = require('../../utils/media');
const games = require('../../utils/games');
const clip = require('../../utils/clip');
const stars = require('../../utils/stars');

const START = { hintEn: 'Match the colors!', hintZh: '先点一张图，再点一样颜色的颜料桶' };

Page({
  data: { audioOnly: AUDIO_ONLY, see: SEE, items: [], pots: [], sel: -1, shake: '', won: false, doneCount: 0, empty: false, hintEn: START.hintEn, hintZh: START.hintZh },
  onLoad() {
    if (!store.gameItems().length) {
      this.setData({ empty: true, hintEn: 'No games here yet', hintZh: '这个系列还没有颜色小游戏' });
      return;
    }
    this.newRound();
  },
  onUnload() {
    clip.stop(true);
  },
  newRound() {
    const pool = store.gameItems();
    const r = games.matchRound(pool, 3);
    this.round = r;
    const make = (u) => ({
      items: r.items.map((it) => ({ en: it.en, zh: it.zh, color: it.color.en, img: u[it.image] || '', done: false })),
      pots: r.pots.map((c) => ({ en: c.en, zh: c.zh, hex: c.hex, inside: [] }))
    });
    this.setData(Object.assign(make({}), { sel: -1, shake: '', won: false, doneCount: 0 }, START));
    const paths = r.items.map((it) => it.image).concat(r.items.map((it) => it.audio));
    media.resolve(paths).then((u) => {
      this.urls = u;
      const imgs = r.items.map((it) => u[it.image] || '');
      const patch = {};
      imgs.forEach((src, i) => { patch['items[' + i + '].img'] = src; });
      this.setData(patch);
    });
  },
  pick(e) {
    const i = e.currentTarget.dataset.i;
    const it = this.data.items[i];
    if (it.done) return;
    this.setData({ sel: i, hintEn: 'What color is the ' + it.en + '?', hintZh: it.zh + '是什么颜色？点颜料桶' });
  },
  drop(e) {
    const pi = e.currentTarget.dataset.i;
    const pot = this.data.pots[pi];
    const sel = this.data.sel;
    if (sel === -1) {
      this.setData({ hintEn: 'Pick a picture first!', hintZh: '先点一张图片哦' });
      return;
    }
    const it = this.data.items[sel];
    if (it.color === pot.en) {
      const src = this.round.items[sel];
      const doneCount = this.data.doneCount + 1;
      const patch = {
        sel: -1,
        doneCount,
        hintEn: pot.en + ' ' + it.en + '!',
        hintZh: pot.zh + '的' + it.zh + '，对啦！'
      };
      patch['items[' + sel + '].done'] = true;
      patch['pots[' + pi + '].inside'] = pot.inside.concat([it.img]);
      this.setData(patch);
      if (src.audio && this.urls) clip.play(this.urls[src.audio], src.start, src.end);
      if (doneCount === this.data.items.length) {
        stars.add(3);
        setTimeout(() => this.setData({ won: true }), 900);
      }
    } else {
      this.setData({ shake: pot.en, hintEn: 'Try again!', hintZh: it.zh + '是什么颜色呢？再试试～' });
      setTimeout(() => this.setData({ shake: '' }), 400);
    }
  },
  again() {
    clip.stop(true);
    this.newRound();
  },
  back() {
    wx.navigateBack();
  }
});

};
window.__MP__.modules["pages/game-spell/game-spell"] = function (require, module, exports) {
const store = require('../../utils/store');
const media = require('../../utils/media');
const games = require('../../utils/games');
const clip = require('../../utils/clip');
const stars = require('../../utils/stars');

const START_HINT = '按顺序点字母，拼出这个单词';

Page({
  data: { idx: 0, total: 0, word: null, img: '', slots: [], tiles: [], filled: 0, wrong: -1, solved: false, finished: false, hint: START_HINT, empty: false },
  onLoad() {
    // 短词在前：3 个字母 → 5 个字母
    this.words = store.spellWords().sort((a, b) => a.w.length - b.w.length);
    if (!this.words.length) {
      this.setData({ empty: true });
      return;
    }
    this.setData({ total: this.words.length });
    this.load(0);
  },
  onUnload() {
    clip.stop(true);
  },
  load(idx) {
    const w = this.words[idx];
    this.cur = w;
    this.tiles = games.spellTiles(w.w, w.w.length >= 5 ? 1 : 2);
    this.setData({
      idx,
      word: { w: w.w, zh: w.zh, lyric: w.lyric, hex: w.color.hex },
      img: '',
      filled: 0,
      solved: false,
      wrong: -1,
      hint: START_HINT,
      slots: w.w.split('').map(() => ''),
      tiles: this.tiles.map((ch) => ({ ch, used: false }))
    });
    media.resolve([w.image, w.audio]).then((u) => {
      if (this.cur !== w) return;
      this.urls = u;
      this.setData({ img: u[w.image] || '' });
      this.say();
    });
  },
  say() {
    const w = this.cur;
    if (w && this.urls) clip.play(this.urls[w.audio], w.start, w.end);
  },
  tap(e) {
    const i = e.currentTarget.dataset.i;
    const d = this.data;
    if (d.solved || d.tiles[i].used) return;
    const target = this.cur.w[d.filled];
    if (d.tiles[i].ch === target) {
      const filled = d.filled + 1;
      const patch = { filled, hint: '对啦！' + target.toUpperCase() };
      patch['tiles[' + i + '].used'] = true;
      patch['slots[' + d.filled + ']'] = target;
      if (filled === this.cur.w.length) {
        patch.solved = true;
        patch.hint = '';
        stars.add(1);
        setTimeout(() => this.say(), 200);
      }
      this.setData(patch);
    } else {
      this.setData({ wrong: i, hint: '再找找下一个字母～' });
      setTimeout(() => this.setData({ wrong: -1 }), 400);
    }
  },
  next() {
    clip.stop(true);
    if (this.data.idx + 1 >= this.words.length) this.setData({ finished: true });
    else this.load(this.data.idx + 1);
  },
  again() {
    this.setData({ finished: false });
    this.load(0);
  },
  back() {
    wx.navigateBack();
  }
});

};
window.__MP__.modules["pages/games/games"] = function (require, module, exports) {
const config = require('../../config');
const AUDIO_ONLY = !!config.AUDIO_ONLY;
const SEE = AUDIO_ONLY ? '听' : '看'; // 不放视频的版本说「听全集」
const store = require('../../utils/store');
const stars = require('../../utils/stars');

Page({
  data: { audioOnly: AUDIO_ONLY, see: SEE, stars: 0, colors: [], seriesList: [], seriesId: '', empty: false },
  onShow() {
    if (this.getTabBar) this.getTabBar().setData({ selected: 2 });
    this.syncSeries();
  },
  syncSeries() {
    const sid = store.currentSeriesId();
    const colors = store.gameColors(sid);
    const empty = store.gameItems(sid).length === 0;
    this.setData({
      stars: stars.get(),
      seriesList: store.series.slice(),
      seriesId: sid,
      colors,
      empty
    });
  },
  onSeries(e) {
    const d = e.currentTarget.dataset;
    if (d.status === 'soon') {
      wx.showToast({ title: '即将上线，敬请期待', icon: 'none' });
      return;
    }
    if (d.id === this.data.seriesId) return;
    store.setSeries(d.id);
    this.syncSeries();
  },
  go(e) {
    if (this.data.empty) {
      wx.showToast({ title: '这个系列还没有小游戏', icon: 'none' });
      return;
    }
    wx.navigateTo({ url: '/pages/' + e.currentTarget.dataset.p + '/' + e.currentTarget.dataset.p });
  }
});

};
window.__MP__.modules["pages/index/index"] = function (require, module, exports) {
const store = require('../../utils/store');
const media = require('../../utils/media');
const member = require('../../utils/member');
const util = require('../../utils/util');
const config = require('../../config');
const AUDIO_ONLY = !!config.AUDIO_ONLY;
const SEE = AUDIO_ONLY ? '听' : '看'; // 不放视频的版本说「听全集」

const REMIND_KEY = 'mimi_trial_remind';

// 广告里的小程序码 / 链接带的钥匙：?k=MIMI7-DY 或 scene=k%3DMIMI7-DY（也接受直接 scene=MIMI7-DY）
function keyFromOptions(o) {
  if (!o) return '';
  if (o.k) return decodeURIComponent(o.k);
  if (o.scene) {
    const s = decodeURIComponent(o.scene);
    const m = /(?:^|&)k=([^&]+)/.exec(s);
    return m ? m[1] : (s.indexOf('=') === -1 ? s : '');
  }
  return '';
}

Page({
  data: { audioOnly: AUDIO_ONLY, see: SEE,
    seriesList: [],
    seriesId: 'mimi-songs',
    header: { title: '', host: '', desc: '', avatar: '/images/mimi.jpg', latin: true },
    colors: [],
    filter: 'all',
    list: [],
    isMember: false,
    memberUntil: '',
    configured: !!(config.CLOUD_ENV || config.MEDIA_BASE),
    showRemind: false,
    claim: null // { key, state: 'ask' | 'busy' | 'ok' | 'used', until }
  },

  applyHeader() {
    const s = store.series.find((x) => x.id === this.data.seriesId) || store.currentSeries();
    const header = store.headerOf(s);
    this.setData({ header });
    if (header.avatar && header.avatar.charAt(0) !== '/') {
      const path = (s && s.avatar) || header.avatar;
      media.resolve([path]).then((u) => {
        if (this.data.seriesId === (s && s.id) && u[path]) this.setData({ 'header.avatar': u[path] });
      });
    }
  },

  onLoad(options) {
    const sid = store.setSeries(store.currentSeriesId());
    this.setData({ seriesList: store.series, seriesId: sid });
    this.applyHeader();
    this.setData({ colors: this.seriesColors() });
    this.shownVersion = store.catalogVersion();
    const key = keyFromOptions(options);
    if (key) this.setData({ claim: { key: key.toUpperCase(), state: 'ask' } });
  },

  onShow() {
    if (this.getTabBar) this.getTabBar().setData({ selected: 0 });
    if (this.shownVersion !== store.catalogVersion()) this.onCatalog(); // 别的页面已经拿到了新目录
    else this.render();
    member.refresh().then(() => this.render());
    store.refresh().then(() => { if (this.shownVersion !== store.catalogVersion()) this.onCatalog(); });
  },

  // 云端有了新剧集：刷新系列、颜色和列表
  onCatalog() {
    this.shownVersion = store.catalogVersion();
    const sid = this.data.seriesId;
    const cur = store.series.find((x) => x.id === sid && x.status === 'live') ||
      store.series.find((x) => x.status === 'live');
    const filterOk = this.data.filter === 'all' ||
      store.episodes.some((e) => e.series === (cur && cur.id) && e.color.en === this.data.filter);
    if (cur) store.setSeries(cur.id);
    this.setData({
      seriesList: store.series.slice(),
      seriesId: cur ? cur.id : sid,
      filter: filterOk ? this.data.filter : 'all'
    }, () => {
      this.applyHeader();
      this.setData({ colors: this.seriesColors() });
      this.render();
    });
  },

  render() {
    const isMember = member.isMember();
    const favs = store.getFavs();
    const f = this.data.filter;
    const sid = this.data.seriesId;
    const eps = store.episodes.filter((e) => e.series === sid && (f === 'all' || e.color.en === f));
    const make = (urls) => eps.map((e) => ({
      id: e.id, no: e.no, unit: e.unit, color: e.color, title: e.title,
      cover: urls[e.cover] || '',
      fav: favs.indexOf(e.id) !== -1,
      free: store.isFree(e),
      locked: store.isLocked(e)
    }));
    this.setData({
      isMember,
      memberUntil: isMember ? util.formatDate(member.state().memberUntil) : '',
      list: make({}),
      showRemind: member.trialEndingSoon() && this.remindNotDismissed()
    });
    media.resolve(eps.map((e) => e.cover)).then((urls) => this.setData({ list: make(urls) }));
  },

  remindNotDismissed() {
    try { return wx.getStorageSync(REMIND_KEY) !== member.state().memberUntil; } catch (e) { return true; }
  },
  closeRemind() {
    try { wx.setStorageSync(REMIND_KEY, member.state().memberUntil); } catch (e) { /* ignore */ }
    this.setData({ showRemind: false });
  },

  seriesColors() {
    const seen = {};
    return store.episodes
      .filter((e) => e.series === this.data.seriesId && e.color.zh && !seen[e.color.en] && (seen[e.color.en] = true))
      .map((e) => e.color);
  },
  onSeries(e) {
    const d = e.currentTarget.dataset;
    if (d.status === 'soon') {
      wx.showToast({ title: '即将上线，敬请期待', icon: 'none' });
      return;
    }
    if (d.id === this.data.seriesId) return;
    store.setSeries(d.id);
    this.setData({ seriesId: d.id, filter: 'all' }, () => {
      this.applyHeader();
      this.setData({ colors: this.seriesColors() });
      this.render();
    });
  },
  onFilter(e) {
    this.setData({ filter: e.currentTarget.dataset.f }, () => this.render());
  },
  onFav(e) {
    const on = store.toggleFav(e.detail.id);
    wx.showToast({ title: on ? '已收藏' : '已取消收藏', icon: 'none' });
    this.render();
  },
  goMember() {
    wx.navigateTo({ url: '/pages/member/member' });
  },

  // ---------- 7 天钥匙 ----------
  claimNow() {
    const c = this.data.claim;
    if (!c || c.state === 'busy') return;
    this.setData({ 'claim.state': 'busy' });
    member.redeem(c.key).then((r) => {
      if (r.ok) {
        this.setData({ 'claim.state': 'ok', 'claim.until': util.formatDate(r.memberUntil) });
        this.render();
      } else if (r.reason === 'trial_used') {
        this.setData({ 'claim.state': 'used' });
      } else {
        this.setData({ 'claim.state': 'ask' });
        wx.showToast({ title: member.reasonText(r.reason), icon: 'none' });
      }
    });
  },
  closeClaim() {
    this.setData({ claim: null });
  },
  claimPlay() {
    const first = store.seriesEpisodes()[0] || store.episodes[0];
    this.setData({ claim: null });
    if (first) wx.navigateTo({ url: '/pages/play/play?id=' + first.id });
  },
  claimToMember() {
    this.setData({ claim: null });
    this.goMember();
  },
  noop() {},

  onShareAppMessage() {
    return { title: '咪咪色彩英语：边看边学颜色和单词', path: '/pages/index/index' };
  }
});

};
window.__MP__.modules["pages/member/member"] = function (require, module, exports) {
const config = require('../../config');
const AUDIO_ONLY = !!config.AUDIO_ONLY;
const SEE = AUDIO_ONLY ? '听' : '看'; // 不放视频的版本说「听全集」
const member = require('../../utils/member');
const util = require('../../utils/util');

Page({
  data: { audioOnly: AUDIO_ONLY, see: SEE,
    isMember: false,
    until: '',
    sourceText: '',
    plans: [],
    planId: '',
    canPay: false,
    code: '',
    focus: false, // 从锁住的集点进来时，光标直接放在兑换码输入框里
    busy: false,
    done: null, // { until, type }
    buy: member.buyInfo ? member.buyInfo() : null // 网页版才有
  },
  onLoad(o) {
    if (o && o.k) this.setData({ code: decodeURIComponent(o.k) });
    if (o && o.from === 'lock') this.setData({ focus: true });
  },
  onShow() {
    this.render();
    member.refresh(true).then(() => this.render());
  },
  render() {
    const s = member.state();
    const isMember = member.isMember();
    const plans = (s.plans || []).map((p) => Object.assign({}, p, { priceText: (p.price / 100).toFixed(p.price % 100 ? 2 : 0) }));
    const rec = plans.find((p) => p.recommend) || plans[0];
    this.setData({
      isMember,
      until: util.formatDate(s.memberUntil),
      sourceText: s.lastSource === 'trial' ? '7 天体验会员' : '会员',
      plans,
      planId: this.data.planId || (rec ? rec.id : ''),
      canPay: member.canPay()
    });
  },
  pickPlan(e) {
    this.setData({ planId: e.currentTarget.dataset.id });
  },
  payNow() {
    if (this.data.busy || !this.data.planId) return;
    this.setData({ busy: true });
    member.pay(this.data.planId).then((r) => {
      this.setData({ busy: false });
      if (r.ok) {
        this.setData({ done: { until: util.formatDate(member.state().memberUntil), type: 'pay' } });
        this.render();
      } else if (r.reason !== 'cancel') {
        wx.showToast({ title: member.reasonText(r.reason), icon: 'none' });
      }
    });
  },
  onCode(e) {
    this.setData({ code: e.detail.value });
  },
  redeemNow() {
    if (this.data.busy) return;
    const code = this.data.code.trim();
    if (!code) {
      wx.showToast({ title: '请输入兑换码', icon: 'none' });
      return;
    }
    this.setData({ busy: true });
    member.redeem(code).then((r) => {
      this.setData({ busy: false });
      if (r.ok) {
        this.setData({ code: '', done: { until: util.formatDate(r.memberUntil), type: r.type, days: r.days } });
        this.render();
      } else {
        wx.showModal({ title: '没有兑换成功', content: member.reasonText(r.reason), showCancel: false });
      }
    });
  },
  closeDone() {
    this.setData({ done: null });
  },
  watch() {
    this.setData({ done: null });
    wx.switchTab({ url: '/pages/index/index' });
  },
  noop() {}
});

};
window.__MP__.modules["pages/play/play"] = function (require, module, exports) {
const config = require('../../config');
const AUDIO_ONLY = !!config.AUDIO_ONLY;
const SEE = AUDIO_ONLY ? '听' : '看'; // 不放视频的版本说「听全集」
const store = require('../../utils/store');
const media = require('../../utils/media');
const member = require('../../utils/member');
const util = require('../../utils/util');

const noop = () => {};
const MODES = ['seq', 'one', 'stop'];
const MODE_TEXT = { seq: '顺序播放', one: '单集循环', stop: '播完停止' };
const COUNTDOWN = 5;

function brief(ep) {
  return ep ? { id: ep.id, no: ep.no, unit: ep.unit || '集', color: ep.color, title: ep.title } : null;
}

Page({
  data: { audioOnly: AUDIO_ONLY, see: SEE,
    ep: null,
    urls: {},
    mode: AUDIO_ONLY ? 'audio' : 'video', // video | audio；不放视频的版本始终是 audio
    wide: false, // 横屏 16:9 版（大屏 / 投屏）
    playMode: 'stop',
    modeText: MODE_TEXT.stop,
    isMember: false,
    fav: false,
    active: -1,
    word: null,
    playing: false,
    audioPlaying: false,
    layout: { cls: 'narrow', land: false, vw: 300, vh: 533 },
    end: null, // { type: 'countdown' | 'stop', n, next, canNext, nextLocked }
    next: null
  },

  onLoad(q) {
    this.video = AUDIO_ONLY ? { play: noop, pause: noop, seek: noop } : wx.createVideoContext('v', this);
    this.t = 0;
    this.modeTouched = false;
    this.layout();
    this.applyMember();
    member.refresh().then(() => this.applyMember());
    const id = q.id || (store.episodes[0] && store.episodes[0].id);
    // 别人分享的新一集，本机列表里可能还没有：先去云端拿一次最新列表
    if (q.id && !store.getEpisode(q.id)) {
      store.refresh(true).then(() => this.loadEpisode(id));
      return;
    }
    this.loadEpisode(id);
  },
  onResize() {
    this.layout();
  },
  onUnload() {
    this.clearTimer();
    const bgm = wx.getBackgroundAudioManager();
    bgm.onTimeUpdate(noop);
    bgm.onPlay(noop);
    bgm.onPause(noop);
    bgm.onStop(noop);
    bgm.onEnded(noop);
  },

  applyMember() {
    const isMember = member.isMember();
    const patch = { isMember };
    if (!this.modeTouched) {
      patch.playMode = isMember ? 'seq' : 'stop';
      patch.modeText = MODE_TEXT[patch.playMode];
    }
    this.setData(patch);
  },

  // 三种布局：
  //  pad-portrait  iPad + 竖屏视频：单词 | 视频 | 歌词
  //  pad-land      iPad + 横屏视频（或竖屏集的 16:9 大屏版）：大视频在左，单词 + 歌词在右
  //  narrow        手机：上下排列
  layout() {
    const { w, h } = util.windowSize();
    const pad = w >= 900 && w > h;
    const land = !!((this.ep && this.ep.landscape) || this.data.wide);
    const hasWords = !!(this.ep && this.ep.words && this.ep.words.length);
    const hasLyrics = !!(this.ep && this.ep.lyrics && this.ep.lyrics.length);
    const side = hasWords || hasLyrics;
    let vw, vh, cls;
    if (pad && land) {
      cls = 'pad-land';
      vw = w - (side ? 48 + 24 + 320 : 48);
      vh = Math.round(vw * 9 / 16);
      const maxH = h - 48 - 16 - 130;
      if (vh > maxH) { vh = maxH; vw = Math.round(vh * 16 / 9); }
    } else if (pad) {
      cls = 'pad-portrait';
      vh = h - 48;
      vw = Math.round(vh * 9 / 16);
    } else {
      cls = 'narrow';
      vw = w - 32;
      vh = land ? Math.round(vw * 9 / 16) : Math.min(Math.round(vw * 16 / 9), Math.round(h * 0.55));
    }
    this.setData({ layout: { cls, land, vw, vh, hasWords, hasLyrics } });
  },

  // ---------- 换集 ----------
  loadEpisode(id) {
    const ep = store.getEpisode(id) || store.episodes[0];
    if (!ep) return;
    if (store.isLocked(ep)) {
      wx.redirectTo({ url: '/pages/member/member' });
      return;
    }
    this.clearTimer();
    this.ep = ep;
    this.t = 0;
    const next = store.nextEpisode(ep.id);
    this.setData({
      wide: false,
      // 没有视频的集（比如 Coco）只放歌、看图；有视频的集回到用户上次选的
      mode: AUDIO_ONLY || !ep.video ? 'audio' : (ep.audio ? (this.chosenMode || 'video') : 'video'),
      ep: {
        id: ep.id, no: ep.no, unit: ep.unit || '集',
        hasAudio: !!ep.audio, hasVideo: !!ep.video, hasWords: !!(ep.words && ep.words.length), hasLyrics: !!(ep.lyrics && ep.lyrics.length),
        color: ep.color, title: ep.title, lyrics: ep.lyrics || [], landscape: !!ep.landscape,
        words: (ep.words || []).map((w) => ({ en: w.en, zh: w.zh, ipa: w.ipa, start: w.start }))
      },
      next: next && next.id !== ep.id ? Object.assign(brief(next), { locked: store.isLocked(next) }) : null,
      fav: store.isFav(ep.id),
      urls: {},
      active: -1,
      word: null,
      end: null
    }, () => this.layout());
    wx.setNavigationBarTitle({ title: '第' + ep.no + (ep.unit || '集') + ' · ' + (ep.title.en || ep.title.zh) });
    const paths = (AUDIO_ONLY ? [] : [ep.video, ep.videoWide]).concat([ep.audio, ep.poster, ep.cover]).concat(ep.words.map((w) => w.image));
    media.resolve(paths).then((u) => {
      if (this.ep !== ep) return;
      this.setData({
        urls: {
          video: u[ep.video] || '',
          wide: u[ep.videoWide] || '',
          audio: u[ep.audio] || '',
          poster: u[ep.poster] || '',
          cover: u[ep.cover] || '',
          words: ep.words.map((w) => u[w.image] || '')
        }
      });
      if (!u[ep.video] && !u[ep.audio]) {
        wx.showToast({ title: media.cloudMode() ? '加载失败，请检查网络' : '请先配置 CLOUD_ENV', icon: 'none' });
      }
      if (this.data.mode === 'audio') this.startAudio(0);
    });
  },

  // ---------- 进度同步：歌词高亮 + 当前单词 ----------
  sync(t) {
    this.t = t;
    const lines = this.ep.lyrics;
    let active = -1;
    for (let i = 0; i < lines.length; i++) {
      if (t >= lines[i].start - 0.1) active = i; else break;
    }
    if (active !== -1 && t > lines[active].end + 1.5) active = -1;
    // 两张卡时间重叠时（Coco：颜色卡较长，物品卡只盖那一句），选较短的那张
    let wi = -1, best = Infinity;
    (this.ep.words || []).forEach((w, i) => {
      if (t >= w.start && t < w.end && (w.end - w.start) < best) {
        best = w.end - w.start;
        wi = i;
      }
    });
    const cur = this.data.word ? this.data.word.i : -1;
    if (active !== this.data.active || wi !== cur) {
      const w = wi === -1 ? null : this.ep.words[wi];
      this.setData({ active, word: w ? { i: wi, en: w.en, zh: w.zh, ipa: w.ipa } : null });
    }
  },
  onVideoTime(e) {
    this.sync(e.detail.currentTime);
  },
  onVideoMeta() {
    if (this.resumeAt) {
      this.video.seek(this.resumeAt);
      this.resumeAt = 0;
    }
  },
  onVideoPlay() { this.setData({ playing: true }); },
  onVideoPause() { this.setData({ playing: false }); },
  onVideoEnded() {
    this.setData({ playing: false });
    this.handleEnd();
  },
  onVideoError() {
    wx.showToast({ title: '视频加载失败，请检查网络', icon: 'none' });
  },

  // ---------- 播完以后 ----------
  handleEnd() {
    const pm = this.data.playMode;
    if (pm === 'one') {
      this.replay();
      return;
    }
    const next = store.nextEpisode(this.ep.id);
    const hasNext = next && next.id !== this.ep.id;
    const nextLocked = hasNext && store.isLocked(next);
    if (pm === 'seq' && member.isMember()) {
      if (!hasNext) { this.replay(); return; }
      if (this.data.mode === 'audio') { this.goNext(); return; }
      this.startCountdown(next);
      return;
    }
    this.setData({
      end: { type: 'stop', next: brief(next), canNext: hasNext && !nextLocked, nextLocked }
    });
  },
  startCountdown(next) {
    this.clearTimer();
    this.setData({ end: { type: 'countdown', n: COUNTDOWN, next: brief(next) } });
    this.timer = setInterval(() => {
      const n = this.data.end ? this.data.end.n - 1 : 0;
      if (n <= 0) this.goNext();
      else this.setData({ 'end.n': n });
    }, 1000);
  },
  clearTimer() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  },
  cancelEnd() {
    this.clearTimer();
    this.setData({ end: null });
  },
  goNext() {
    this.clearTimer();
    const next = store.nextEpisode(this.ep.id);
    if (!next) return;
    if (store.isLocked(next)) {
      this.setData({ end: null });
      this.goMember();
      return;
    }
    this.loadEpisode(next.id);
  },
  replay() {
    this.clearTimer();
    this.setData({ end: null });
    if (this.data.mode === 'video') {
      this.video.seek(0);
      this.video.play();
    } else {
      this.startAudio(0);
    }
  },

  // ---------- 控制按钮 ----------
  togglePlay() {
    if (this.data.mode === 'audio') return this.toggleAudio();
    if (this.data.playing) this.video.pause(); else this.video.play();
  },
  cyclePlayMode() {
    this.modeTouched = true;
    let pm = MODES[(MODES.indexOf(this.data.playMode) + 1) % MODES.length];
    if (pm === 'seq' && !member.isMember()) {
      pm = 'one';
      wx.showModal({
        title: '自动下一集要输入兑换码',
        content: AUDIO_ONLY ? '输入兑换码后可以听全集，播完会自动播放下一集。' : '输入兑换码后可以看全集，播完会自动播放下一集，投屏到电视也能连着播。',
        confirmText: '输入兑换码',
        cancelText: '先不用',
        success: (r) => { if (r.confirm) this.goMember(); }
      });
    }
    this.setData({ playMode: pm, modeText: MODE_TEXT[pm] });
    wx.showToast({ title: MODE_TEXT[pm], icon: 'none' });
  },
  toggleWide() {
    if (this.ep.landscape) return; // 横屏集本身就是 16:9
    if (!this.data.urls.wide) {
      wx.showToast({ title: '这一集还没有横屏版', icon: 'none' });
      return;
    }
    this.resumeAt = this.t;
    this.setData({ wide: !this.data.wide }, () => this.layout());
  },
  setMode(e) {
    const mode = e.currentTarget.dataset.m;
    if (mode === this.data.mode) return;
    this.chosenMode = mode;
    if (mode === 'audio') {
      this.video.pause();
      this.setData({ mode, wide: false }, () => {
        this.layout();
        this.startAudio(this.t);
      });
    } else {
      wx.getBackgroundAudioManager().stop();
      this.resumeAt = this.t;
      this.setData({ mode, audioPlaying: false }, () => this.layout());
    }
  },
  toggleFav() {
    const fav = store.toggleFav(this.ep.id);
    this.setData({ fav });
    wx.showToast({ title: fav ? '已收藏' : '已取消收藏', icon: 'none' });
  },
  seek(t) {
    if (this.data.mode === 'video') {
      this.video.seek(t);
      this.video.play();
    } else {
      const bgm = wx.getBackgroundAudioManager();
      if (bgm.src) { bgm.seek(t); bgm.play(); } else this.startAudio(t);
    }
    this.sync(t);
  },
  onLine(e) {
    this.seek(this.ep.lyrics[e.currentTarget.dataset.i].start);
  },
  onWord(e) {
    this.seek(this.ep.words[e.currentTarget.dataset.i].start);
  },
  goMember() {
    wx.navigateTo({ url: '/pages/member/member' });
  },

  // ---------- 只听歌：后台音频，锁屏也能播 ----------
  startAudio(from) {
    const ep = this.ep;
    const src = this.data.urls.audio;
    if (!src) return;
    const bgm = wx.getBackgroundAudioManager();
    bgm.onTimeUpdate(() => this.sync(bgm.currentTime));
    bgm.onPlay(() => this.setData({ audioPlaying: true }));
    bgm.onPause(() => this.setData({ audioPlaying: false }));
    bgm.onStop(() => this.setData({ audioPlaying: false }));
    bgm.onEnded(() => {
      this.setData({ audioPlaying: false });
      this.handleEnd();
    });
    bgm.title = ep.title.en;
    bgm.epname = '咪咪色彩英语';
    bgm.singer = 'Mimi';
    if (this.data.urls.cover) bgm.coverImgUrl = this.data.urls.cover;
    bgm.startTime = from || 0;
    bgm.src = src; // 设置 src 后自动播放
  },
  toggleAudio() {
    const bgm = wx.getBackgroundAudioManager();
    if (this.data.audioPlaying) bgm.pause();
    else if (bgm.src === this.data.urls.audio && bgm.paused) bgm.play();
    else this.startAudio(this.t);
  },

  noop() {},
  onShareAppMessage() {
    return { title: '咪咪色彩英语：' + this.ep.title.en, path: '/pages/play/play?id=' + this.ep.id };
  }
});

};
window.__MP__.modules["pages/words/words"] = function (require, module, exports) {
const config = require('../../config');
const AUDIO_ONLY = !!config.AUDIO_ONLY;
const SEE = AUDIO_ONLY ? '听' : '看'; // 不放视频的版本说「听全集」
const store = require('../../utils/store');
const media = require('../../utils/media');
const clip = require('../../utils/clip');

// 点卡片：播放这个单词在儿歌里的那一段；长按：去看整集
Page({
  data: { audioOnly: AUDIO_ONLY, see: SEE, seriesList: [], seriesId: '', colors: [], filter: 'all', words: [], playing: '', empty: false },
  onShow() {
    if (this.getTabBar) this.getTabBar().setData({ selected: 1 });
    this.syncSeries();
    this.render();
  },
  onHide() {
    this.stop();
  },
  syncSeries() {
    const sid = store.currentSeriesId();
    this.setData({ seriesList: store.series.slice(), seriesId: sid, colors: store.colors(sid) });
  },
  onSeries(e) {
    const d = e.currentTarget.dataset;
    if (d.status === 'soon') {
      wx.showToast({ title: '即将上线，敬请期待', icon: 'none' });
      return;
    }
    if (d.id === this.data.seriesId) return;
    this.stop();
    store.setSeries(d.id);
    this.setData({ seriesId: d.id, filter: 'all', colors: store.colors(d.id) }, () => this.render());
  },
  render() {
    const f = this.data.filter;
    const sid = this.data.seriesId || store.currentSeriesId();
    this.all = [];
    const seen = {}; // 同一个词在整个系列里只列一次（Coco 每集结尾都变回 green）
    store.seriesEpisodes(sid).forEach((ep) => {
      const locked = store.isLocked(ep);
      ep.words.forEach((w) => !seen[w.en] && (seen[w.en] = true) && this.all.push({
        key: ep.id + ':' + w.en, en: w.en, zh: w.zh, ipa: w.ipa, start: w.start, end: w.end,
        image: w.image, audio: ep.audio, episode: ep.id, color: ep.color, locked,
        shift: /\/word-[^/]+$/.test(w.image || '') // 左上角贴了单词卡的横图：小图往右取景，避开贴片
      }));
    });
    const list = this.all.filter((w) => f === 'all' || w.color.en === f);
    const make = (u) => list.map((w) => Object.assign({}, w, { img: u[w.image] || '' }));
    this.setData({ words: make({}), empty: !this.all.length });
    media.resolve(list.map((w) => w.image)).then((u) => this.setData({ words: make(u) }));
  },
  onFilter(e) {
    this.setData({ filter: e.currentTarget.dataset.f }, () => this.render());
  },
  onTap(e) {
    const w = this.data.words[e.currentTarget.dataset.i];
    if (w.locked) {
      wx.navigateTo({ url: '/pages/member/member?from=lock' });
      return;
    }
    if (this.data.playing === w.key) return this.stop();
    this.setData({ playing: w.key });
    media.resolve([w.audio]).then((u) => {
      if (this.data.playing !== w.key) return;
      clip.play(u[w.audio], w.start, w.end, () => {
        if (this.data.playing === w.key) this.setData({ playing: '' });
      });
    });
  },
  onLongPress(e) {
    const w = this.data.words[e.currentTarget.dataset.i];
    wx.navigateTo({ url: w.locked ? '/pages/member/member?from=lock' : '/pages/play/play?id=' + w.episode });
  },
  stop() {
    clip.stop(true);
    if (this.data.playing) this.setData({ playing: '' });
  }
});

};
window.__MP__.modules["utils/clip"] = function (require, module, exports) {
// 播放一首歌里的某一段（单词卡、小游戏提示用）
let ctx = null;
let seg = null;
let onDone = null;

function ensure() {
  if (ctx) return ctx;
  ctx = wx.createInnerAudioContext();
  ctx.obeyMuteSwitch = false;
  ctx.onTimeUpdate(() => {
    if (seg && ctx.currentTime >= seg.end) stop();
  });
  ctx.onEnded(() => stop());
  ctx.onError((e) => {
    console.error('clip error', e);
    stop();
  });
  return ctx;
}

function play(src, start, end, done) {
  if (!src) {
    if (done) done();
    return;
  }
  const a = ensure();
  stop(true);
  seg = { start, end };
  onDone = done || null;
  if (a.src !== src) a.src = src;
  a.startTime = start;
  a.seek(start);
  a.play();
}

function stop(silent) {
  const cb = onDone;
  seg = null;
  onDone = null;
  if (ctx) ctx.stop();
  if (cb && !silent) cb();
}

module.exports = { play, stop };

};
window.__MP__.modules["utils/games"] = function (require, module, exports) {
// 小游戏出题逻辑（纯函数，方便测试）
const { shuffle, sample } = require('./util');

// 干扰色：题库里颜色不够时，用这些凑颜料桶
const PALETTE = [
  { en: 'Blue', zh: '蓝色', hex: '#2F7DE1' },
  { en: 'Green', zh: '绿色', hex: '#3BAA5C' },
  { en: 'Yellow', zh: '黄色', hex: '#E0A800' },
  { en: 'Purple', zh: '紫色', hex: '#8E5BD6' },
  { en: 'Orange', zh: '橙色', hex: '#F07B1F' }
];

function byColor(items) {
  const groups = {};
  items.forEach((it) => {
    (groups[it.color.en] = groups[it.color.en] || []).push(it);
  });
  return groups;
}

// 配一配：3 张图（尽量 2 种以上颜色）+ 3 个颜料桶（图片的颜色 + 干扰色）
function matchRound(items, count) {
  count = count || 3;
  const groups = byColor(items);
  const colors = shuffle(Object.keys(groups));
  const picked = [];
  // 先每种颜色拿一张，保证颜色多样，再随便补
  colors.forEach((c) => { if (picked.length < count) picked.push(sample(groups[c], 1)[0]); });
  shuffle(items).forEach((it) => {
    if (picked.length < count && picked.indexOf(it) === -1) picked.push(it);
  });
  const potMap = {};
  picked.forEach((it) => { potMap[it.color.en] = it.color; });
  const pots = Object.keys(potMap).map((k) => potMap[k]);
  const want = Math.max(3, pots.length + 1); // 至少 1 个干扰色，最少 3 个桶
  shuffle(PALETTE).forEach((c) => {
    if (pots.length < want && !potMap[c.en]) { pots.push(c); potMap[c.en] = c; }
  });
  return { items: shuffle(picked), pots: shuffle(pots) };
}

// 找一找：找出 target 颜色的那一张；返回 null 表示题库不够出题
function findRound(items, preferColors, lastColor) {
  const groups = byColor(items);
  const colorKeys = Object.keys(groups);
  if (colorKeys.length < 2) return null;
  let targets = (preferColors || []).filter((c) => groups[c]);
  if (!targets.length) targets = colorKeys;
  if (targets.length > 1 && lastColor) targets = targets.filter((c) => c !== lastColor);
  const target = sample(targets, 1)[0];
  const answer = sample(groups[target], 1)[0];
  const others = shuffle(colorKeys.filter((c) => c !== target)).slice(0, 2).map((c) => sample(groups[c], 1)[0]);
  return { color: answer.color, answer, options: shuffle([answer].concat(others)) };
}

// 拼一拼：单词的字母 + 干扰字母，打乱
function spellTiles(word, extra) {
  extra = extra === undefined ? 2 : extra;
  const letters = word.toLowerCase().split('');
  const pool = 'abcdefghijklmnopqrstuvwxyz'.split('').filter((c) => letters.indexOf(c) === -1);
  let tiles = shuffle(letters.concat(sample(pool, extra)));
  if (tiles.join('').indexOf(letters.join('')) === 0 && tiles.length > 1) tiles = tiles.slice(1).concat(tiles[0]);
  return tiles;
}

module.exports = { PALETTE, matchRound, findRound, spellTiles };

};
window.__MP__.modules["utils/media"] = function (require, module, exports) {
// 网页版媒体地址：替换 miniprogram/utils/media.js（接口一样）。
//  · 一般文件：腾讯云存储公开地址（MEDIA_BASE），打不开时运行壳会改用 FALLBACK_BASE（GitHub Pages 备份）
//  · 玩转色彩的视频和封面：kids-color 网站上的文件
//  · 咪咪色彩英语第 4 集起的视频：会员用兑换码向云函数 redeem 换 10 分钟的临时链接
const W = window.MIMI_WEB || {};

const cache = {}; // path -> { url, exp }
const locked = {}; // path -> true

function clean(p) { return String(p || '').replace(/^\//, ''); }
function base() { return W.MEDIA_BASE || ''; }
// 腾讯云存储在这台设备上打不开过一次（比如在国外），之后直接用 GitHub Pages 备份，不再每次等 6 秒
let primaryDown = false;
try { primaryDown = sessionStorage.getItem('mimi_primary_down') === '1'; } catch (e) { /* ignore */ }
function liveBase() { return primaryDown && W.FALLBACK_BASE ? W.FALLBACK_BASE : base(); }

// 哪一集、是不是要兑换码的视频
function episodeOfPath(path) {
  const store = require('./store');
  const p = clean(path);
  return store.episodes.find((e) => [e.video, e.videoWide].some((v) => v && clean(v) === p)) || null;
}
function needsCode(path) {
  const ep = episodeOfPath(path);
  return !!(ep && (W.CODE_SERIES || ['mimi-songs']).indexOf(ep.series) >= 0 && ep.no > (W.FREE_EPISODES || 3) && /\.mp4$/i.test(path));
}
function kidsColor(path) {
  const m = /^series\/wanzhuan-secai\/(\d+)\/(lesson-\d+\.mp4|cover\.jpg)$/.exec(clean(path));
  if (!m || !W.KIDS_COLOR_BASE) return '';
  const n = String(Number(m[1])).padStart(2, '0');
  return W.KIDS_COLOR_BASE + 'lesson-' + n + (/\.mp4$/.test(m[2]) ? '.mp4' : '.jpg');
}

function publicUrl(path) {
  const p = clean(path);
  return kidsColor(p) || (liveBase() ? liveBase() + p : '');
}

function get(path) {
  if (!path) return '';
  const p = clean(path);
  const c = cache[p];
  if (c && c.exp > Date.now()) return c.url;
  if (needsCode(p)) return '';
  return publicUrl(p);
}

function isLocked(path) {
  return !!locked[clean(path)];
}

function resolve(paths) {
  const list = Array.from(new Set((paths || []).filter(Boolean).map(clean)));
  const member = require('./member');
  const want = {}; // episodeId -> true
  list.forEach((p) => {
    if (!needsCode(p) || get(p)) return;
    if (!member.isMember()) { locked[p] = true; return; }
    const ep = episodeOfPath(p);
    if (ep) want[ep.id] = true;
  });
  return Promise.all(Object.keys(want).map((id) => member.memberUrls(id).then((r) => {
    if (!r.ok) {
      if (r.message && r.code !== 'NO_CODE') wx.showToast({ title: r.message, icon: 'none', duration: 3000 });
      return;
    }
    const exp = (r.urlExpiresAt || Date.now() + 540000) - 60000;
    Object.keys(r.urls || {}).forEach((p) => { cache[clean(p)] = { url: r.urls[p], exp }; delete locked[clean(p)]; });
  }))).then(() => {
    const out = {};
    list.forEach((p) => { out[p] = get(p); });
    (paths || []).forEach((p) => { if (p && out[clean(p)] !== undefined) out[p] = out[clean(p)]; });
    return out;
  });
}

function clearLocked() {
  Object.keys(locked).forEach((p) => { delete locked[p]; });
}

function cloudMode() { return true; }

// 运行壳在图片/视频/音频打不开时调用：改用 GitHub Pages 上的备份
window.MP_FALLBACK = function (url) {
  if (!url || !W.FALLBACK_BASE || !base() || url.indexOf(base()) !== 0) return '';
  primaryDown = true;
  try { sessionStorage.setItem('mimi_primary_down', '1'); } catch (e) { /* ignore */ }
  return W.FALLBACK_BASE + url.slice(base().length);
};

// 只放网站的系列（Sing with Lulu 等，tools/build_web.py 从 web-extra/ 打包进来）：
// 云存储的目录里没有它们，拿到新目录时补进去，不然会被换掉
function withWebExtra(c) {
  let extra = { series: [], episodes: [] };
  try { extra = require('../data/web-extra'); } catch (e) { /* 没有就算了 */ }
  if (!c || !extra.episodes.length) return c;
  const sIds = new Set((c.series || []).map((x) => x.id));
  const eIds = new Set((c.episodes || []).map((x) => x.id));
  return Object.assign({}, c, {
    series: (c.series || []).concat(extra.series.filter((x) => !sIds.has(x.id))),
    episodes: (c.episodes || []).concat(extra.episodes.filter((x) => !eIds.has(x.id))),
  });
}

// 剧集目录：云存储里的 data/catalog.json（和小程序用的是同一份）
window.MP_CLOUD = function (o) {
  const d = (o && o.data) || {};
  if (o.name === 'member' && d.action === 'catalog' && base()) {
    return fetch(base() + 'data/catalog.json', { cache: 'no-cache' })
      .then((r) => r.json())
      .then((c) => ({ result: d.have && d.have === c.version ? { ok: true, same: true, version: c.version } : { ok: true, version: c.version, catalog: withWebExtra(c) } }));
  }
  return Promise.reject(new Error('网页版没有这个云函数：' + o.name + ' ' + (d.action || '')));
};

module.exports = { get, resolve, isLocked, clearLocked, cloudMode };

};
window.__MP__.modules["utils/member"] = function (require, module, exports) {
// 网页版会员：替换 miniprogram/utils/member.js（接口一样）。
// 用网站自己的兑换码（云函数 redeem，集合 redeem_codes），和原来的 mimi-web-member 网站共用：
// 同一个浏览器里，在旧网站输过的码、到期日在这里照样有效（localStorage 的键名相同）。
const media = require('./media');

const W = window.MIMI_WEB || {};
const LS_CODE = 'mimi_redeem_code';
const LS_DEVICE = 'mimi_device_id';
const LS_EXPIRES = 'mimi_member_expires_at';

const REASONS = {
  empty: '请输入兑换码',
  not_found: '没有找到这个码，检查一下有没有输错',
  expired: '这个码已经过期了',
  error: '出了点问题，请稍后再试'
};

function ls(k, v) {
  try {
    if (v === undefined) return localStorage.getItem(k) || '';
    if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v);
  } catch (e) { /* ignore */ }
  return '';
}

function deviceId() {
  let id = ls(LS_DEVICE);
  if (!/^[A-Za-z0-9_-]{8,64}$/.test(id)) {
    const a = new Uint8Array(16);
    crypto.getRandomValues(a);
    id = 'w' + Array.from(a).map((b) => ('0' + b.toString(16)).slice(-2)).join('');
    ls(LS_DEVICE, id);
  }
  return id;
}

function normalize(raw) {
  return String(raw || '')
    .replace(/[！-～]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xFEE0))
    .toUpperCase().replace(/[^A-Z0-9]/g, '');
}

function state() {
  const app = getApp();
  if (!app.globalData.member) {
    app.globalData.member = { loaded: false, memberUntil: 0, lastSource: '', trialUsed: true, plans: [], pay: { enabled: false } };
  }
  const s = app.globalData.member;
  if (W.ALL_FREE) { // 暂时不用兑换码：人人都能看全集
    s.memberUntil = Date.now() + 365 * 86400000;
    s.lastSource = 'free';
    s.loaded = true;
    return s;
  }
  const code = ls(LS_CODE);
  const exp = Number(ls(LS_EXPIRES)) || 0;
  // 有码、还没到期就算会员（第一次兑换后才知道到期日；不知道时先当作一年）
  s.memberUntil = code ? (exp || Date.now() + 365 * 86400000) : 0;
  s.lastSource = code ? 'code' : '';
  return s;
}

function isMember() {
  return state().memberUntil > Date.now();
}

let appPromise = null;
function cloudApp() {
  if (appPromise) return appPromise;
  appPromise = new Promise((resolve, reject) => {
    const sdk = window.cloudbase;
    if (!sdk || !W.CLOUD_ENV) return reject(new Error('NO_SDK'));
    const app = sdk.init({ env: W.CLOUD_ENV });
    const auth = app.auth({ persistence: 'local' });
    Promise.resolve(auth.getLoginState ? auth.getLoginState() : null).then((st) => {
      if (st) return st;
      if (auth.signInAnonymously) return auth.signInAnonymously();
      if (auth.anonymousAuthProvider) return auth.anonymousAuthProvider().signIn();
      throw new Error('NO_ANON');
    }).then(() => resolve(app), reject);
  });
  appPromise.catch(() => { appPromise = null; });
  return appPromise;
}

// 调网站的 redeem 云函数；episodeId 不空时顺便拿这一集的临时播放链接
function call(code, episodeId) {
  return cloudApp()
    .then((app) => app.callFunction({ name: W.REDEEM_FN || 'redeem', data: { code, deviceId: deviceId(), episodeId: episodeId || '' } }))
    .then((res) => {
      const r = (res && res.result) || {};
      if (r.ok && r.memberExpiresAt) ls(LS_EXPIRES, String(r.memberExpiresAt));
      return r;
    }, (err) => {
      console.warn('redeem call failed', err);
      return { ok: false, code: 'NETWORK', message: '连不上服务器，请检查网络后再试' };
    });
}

function forget() {
  ls(LS_CODE, null);
  ls(LS_EXPIRES, null);
  media.clearLocked();
}

// 码失效（停用、过期、设备满、被删）时清掉本地的码
function checkResult(r) {
  if (!r.ok && /^(NOT_FOUND|DISABLED|EXPIRED|DEVICE_LIMIT|BAD_FORMAT)$/.test(r.code)) forget();
  return r;
}

let pending = null;
function refresh(force) {
  const s = state();
  if (W.ALL_FREE) return Promise.resolve(s);
  const code = ls(LS_CODE);
  if (!code) { s.loaded = true; return Promise.resolve(s); }
  if (Number(ls(LS_EXPIRES)) && Date.now() > Number(ls(LS_EXPIRES))) { forget(); return Promise.resolve(state()); }
  if (!force && s.loaded && Date.now() - (s.loadedAt || 0) < 60000) return Promise.resolve(s);
  if (pending) return pending;
  pending = call(code, '').then((r) => {
    pending = null;
    checkResult(r);
    const st = state();
    st.loaded = true;
    st.loadedAt = Date.now();
    return st;
  });
  return pending;
}

function redeem(raw) {
  const code = normalize(raw);
  if (!code) return Promise.resolve({ ok: false, reason: 'empty' });
  return call(code, '').then((r) => {
    if (!r.ok) {
      lastMessage = r.message || REASONS.error;
      return { ok: false, reason: 'web', message: r.message, webCode: r.code };
    }
    ls(LS_CODE, code);
    media.clearLocked();
    const until = r.memberExpiresAt || state().memberUntil;
    return { ok: true, memberUntil: until, type: 'code', days: Math.round((until - Date.now()) / 86400000) };
  });
}

// 会员集的临时播放链接（给 media 用）
function memberUrls(episodeId) {
  const code = ls(LS_CODE);
  if (!code) return Promise.resolve({ ok: false, code: 'NO_CODE' });
  return call(code, episodeId).then(checkResult);
}

function canPay() { return false; }
function pay() { return Promise.resolve({ ok: false, reason: 'pay_disabled' }); }

// 网页版：显示收款码和加微信（小程序里没有这一块）
function buyInfo() {
  return {
    price: W.PRICE_TEXT || '会员一年 ¥99',
    wechat: W.WECHAT_ID || '',
    payImg: W.PAY_IMG || '',
    contactImg: W.CONTACT_IMG || ''
  };
}

let lastMessage = '';
function reasonText(reason, r) {
  if (r && r.message) return r.message;
  return REASONS[reason] || lastMessage || REASONS.error;
}

function trialEndingSoon() { return false; }

module.exports = { state, isMember, refresh, redeem, canPay, pay, reasonText, trialEndingSoon, buyInfo, memberUrls, web: true };

};
window.__MP__.modules["utils/stars"] = function (require, module, exports) {
const KEY = 'mimi_stars';
function get() {
  try { return wx.getStorageSync(KEY) || 0; } catch (e) { return 0; }
}
function add(n) {
  const v = get() + n;
  try { wx.setStorageSync(KEY, v); } catch (e) { /* ignore */ }
  return v;
}
module.exports = { get, add };

};
window.__MP__.modules["utils/store"] = function (require, module, exports) {
const config = require('../config');
const member = require('./member');

// 剧集列表：先用打包在小程序里的那份，再从云存储的 data/catalog.json 拿最新的。
// 每天加新一集只要更新云存储里的文件，不用重新提审。
// 三个数组始终是同一个对象（原地替换内容），页面里拿到的引用不会过期。
const BUNDLED_VERSION = require('../data/version');
// 不放视频的版本（config.AUDIO_ONLY）：只收有歌（音频）的集；一集都没有的系列也不显示（「即将上线」的除外）
function withAudio(list) {
  return config.AUDIO_ONLY ? list.filter((e) => !!e.audio) : list.slice();
}
function withEpisodes(list, eps) {
  return config.AUDIO_ONLY ? list.filter((s) => s.status === 'soon' || eps.some((e) => e.series === s.id)) : list.slice();
}
const episodes = withAudio(require('../data/episodes'));
const series = withEpisodes(require('../data/series'), episodes);
const extras = require('../data/extras').slice();

const CATALOG_KEY = 'mimi_catalog';
const SERIES_KEY = 'mimi_series';
const REFRESH_EVERY = 5 * 60 * 1000; // 同一次使用里最多 5 分钟查一次
const DEFAULT_AVATAR = '/images/mimi.jpg';
const MIMI_HELLO = "Hi, I'm Mimi!";
const MIMI_TAGLINE = '戴贝雷帽的小猫画家，每集带你认识一种颜色';

let version = BUNDLED_VERSION;
let lastCheck = 0;
let pending = null;
let seriesId = '';

function replace(arr, list) {
  arr.splice.apply(arr, [0, arr.length].concat(list));
}
function validCatalog(c) {
  return !!(c && typeof c.version === 'string' && Array.isArray(c.episodes) && c.episodes.length &&
    Array.isArray(c.series) && c.series.length && Array.isArray(c.extras || []));
}
function apply(c) {
  replace(episodes, withAudio(c.episodes));
  replace(series, withEpisodes(c.series, episodes));
  replace(extras, c.extras || []);
  version = c.version;
  if (seriesId && !usableId(seriesId)) seriesId = '';
}

// 启动时：本机存过的、比打包版本新的目录先用上（没网也能看到之前拿到的新集）
(function useCached() {
  try {
    const c = wx.getStorageSync(CATALOG_KEY);
    if (validCatalog(c) && c.version > BUNDLED_VERSION) apply(c);
  } catch (e) { /* ignore */ }
})();

// 从云端拿最新目录。返回 Promise<boolean>：内容有没有变。
function refresh(force) {
  if (!config.CLOUD_ENV || !wx.cloud) return Promise.resolve(false);
  if (pending) return pending;
  if (!force && Date.now() - lastCheck < REFRESH_EVERY) return Promise.resolve(false);
  pending = wx.cloud.callFunction({ name: 'member', data: { action: 'catalog', have: version } })
    .then((r) => {
      lastCheck = Date.now();
      const res = (r && r.result) || {};
      const c = res.catalog;
      // 云端的比打包的还旧（比如刚发布了新代码、云存储还没更新）就不用
      if (!res.ok || !validCatalog(c) || c.version === version || c.version < BUNDLED_VERSION) return false;
      apply(c);
      try { wx.setStorageSync(CATALOG_KEY, c); } catch (e) { /* ignore */ }
      return true;
    })
    .catch((e) => { console.error('catalog refresh failed', e); return false; })
    .then((changed) => { pending = null; return changed; });
  return pending;
}
function catalogVersion() {
  return version;
}

function liveSeries() {
  return series.filter((s) => s.status === 'live' || !s.status);
}
function firstLiveId() {
  const s = liveSeries()[0] || series[0];
  return s ? s.id : 'mimi-songs';
}
function usableId(id) {
  return !!id && series.some((s) => s.id === id && s.status !== 'soon' && s.status !== 'hidden');
}
function currentSeriesId() {
  if (usableId(seriesId)) return seriesId;
  try {
    const saved = wx.getStorageSync(SERIES_KEY);
    if (usableId(saved)) {
      seriesId = saved;
      return seriesId;
    }
  } catch (e) { /* ignore */ }
  seriesId = firstLiveId();
  return seriesId;
}
function setSeries(id) {
  if (!usableId(id)) return currentSeriesId();
  seriesId = id;
  try { wx.setStorageSync(SERIES_KEY, id); } catch (e) { /* ignore */ }
  return seriesId;
}
function currentSeries() {
  const id = currentSeriesId();
  return series.find((s) => s.id === id) || series[0] || null;
}
function seriesEpisodes(sid) {
  const id = sid || currentSeriesId();
  return episodes.filter((e) => e.series === id);
}

// 首页头部：选中系列的 title / host / desc / avatar。
// mimi-songs 或缺字段时，沿用原来的欢迎语和打包头像，不改变现有系列的样子。
function headerOf(s) {
  s = s || currentSeries();
  const avatar = (s && s.avatar) || DEFAULT_AVATAR;
  if (!s || s.id === 'mimi-songs') {
    return {
      title: (s && (s.helloEn || s.headerEn)) || MIMI_HELLO,
      host: '',
      desc: (s && (s.helloZh || s.headerZh)) || MIMI_TAGLINE,
      avatar,
      latin: true
    };
  }
  return {
    title: s.title || '',
    host: s.host || '',
    desc: s.desc || '',
    avatar,
    latin: false
  };
}

const FAV_KEY = 'mimi_favs';

function getFavs() {
  try { return wx.getStorageSync(FAV_KEY) || []; } catch (e) { return []; }
}
function isFav(id) {
  return getFavs().indexOf(id) !== -1;
}
function toggleFav(id) {
  const favs = getFavs();
  const i = favs.indexOf(id);
  if (i === -1) favs.unshift(id); else favs.splice(i, 1);
  try { wx.setStorageSync(FAV_KEY, favs); } catch (e) { /* ignore */ }
  return i === -1;
}

function isFree(ep) {
  return ep.no <= config.FREE_EPISODES;
}
function isLocked(ep) {
  return !isFree(ep) && !member.isMember();
}

function getEpisode(id) {
  return episodes.find((e) => e.id === id) || null;
}
// 下一集只在同一个系列里找
function nextEpisode(id) {
  const cur = episodes.find((e) => e.id === id);
  if (!cur) return episodes[0] || null;
  const same = episodes.filter((e) => e.series === cur.series);
  if (same.length < 2) return cur;
  return same[(same.indexOf(cur) + 1) % same.length];
}

function colors(sid) {
  const seen = {};
  return seriesEpisodes(sid).filter((e) => e.color && e.color.en && !seen[e.color.en] && (seen[e.color.en] = true)).map((e) => e.color);
}

// 能看（免费或会员）的剧集
function playable(sid) {
  return seriesEpisodes(sid).filter((e) => !isLocked(e));
}

// 颜色小游戏用的剧集：能看的、单一颜色的（复习、混色那几集不算）
function gameEpisodes(sid) {
  return playable(sid).filter((e) => e.game !== false);
}

// 小游戏题库：当前系列能看的剧集的单词 + 同系列的 extras（默认算 mimi-songs）
function gameItems(sid) {
  const id = sid || currentSeriesId();
  const items = {};
  extras.forEach((x) => {
    if ((x.series || 'mimi-songs') !== id) return;
    items[x.en] = { en: x.en, zh: x.zh, color: x.color, image: x.image };
  });
  gameEpisodes(id).forEach((ep) => {
    const hasObjectColors = (ep.words || []).some((w) => w.color && w.color.en);
    ep.words.forEach((w) => {
      // Coco：只用带自己颜色的物品卡（plum=purple）。Mimi：仍用整集的颜色。
      if (hasObjectColors && !w.color) return;
      if (!w.color && w.en.toLowerCase() === ep.color.en.toLowerCase()) return; // 颜色词本身不当物品
      const color = w.color || ep.color;
      const old = items[w.en];
      items[w.en] = {
        en: w.en, zh: w.zh, color: color,
        image: old && old.color.en === color.en ? old.image : w.image,
        audio: ep.audio, start: w.start, end: w.end
      };
    });
  });
  return Object.keys(items).map((k) => items[k]);
}

// 小游戏「已学会的颜色」：Mimi 仍是每集的颜色；Coco 用物品卡自己的颜色
function gameColors(sid) {
  const seen = {};
  const out = [];
  gameItems(sid).forEach((it) => {
    if (it.color && it.color.en && !seen[it.color.en]) {
      seen[it.color.en] = true;
      out.push(it.color);
    }
  });
  return out;
}

function spellWords(sid) {
  const out = [];
  playable(sid).forEach((ep) => {
    ep.spell.forEach((s) => out.push(Object.assign({ audio: ep.audio, color: ep.color }, s)));
  });
  return out;
}

module.exports = { gameEpisodes, refresh, catalogVersion,
  episodes, series, getFavs, isFav, toggleFav, isFree, isLocked,
  getEpisode, nextEpisode, colors, playable, gameItems, gameColors, spellWords,
  liveSeries, currentSeriesId, setSeries, currentSeries, seriesEpisodes, headerOf
};

};
window.__MP__.modules["utils/util"] = function (require, module, exports) {
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

function sample(arr, n) {
  return shuffle(arr).slice(0, n);
}

function pad2(n) {
  return (n < 10 ? '0' : '') + n;
}

function formatDate(ms) {
  if (!ms) return '';
  const d = new Date(ms);
  return d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日';
}

function windowSize() {
  const info = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync();
  return { w: info.windowWidth, h: info.windowHeight };
}

function platform() {
  try {
    const info = wx.getDeviceInfo ? wx.getDeviceInfo() : wx.getSystemInfoSync();
    return info.platform || '';
  } catch (e) {
    return '';
  }
}

module.exports = { shuffle, sample, pad2, formatDate, windowSize, platform };

};
window.__MP__.modules["data/web-extra"] = function (require, module, exports) {
module.exports = {"series": [{"id": "sing-with-lulu", "title": "Sing with Lulu", "host": "穿红卫衣的 Lulu", "desc": "唱英文儿歌，学 107 个常用词", "hex": "#D93A3A", "status": "live", "unit": "首", "avatar": "series/sing-with-lulu/avatar.jpg"}], "episodes": [{"id": "lulu-01", "series": "sing-with-lulu", "unit": "首", "no": 1, "color": {"en": "Colours Song", "zh": "颜色儿歌", "hex": "#D93A3A"}, "title": {"en": "Colours Song", "zh": "颜色儿歌"}, "landscape": true, "duration": 89.2, "video": "", "videoWide": "", "audio": "series/sing-with-lulu/01-colours/01-colours.mp3", "cover": "series/sing-with-lulu/01-colours/cover.jpg", "poster": "series/sing-with-lulu/01-colours/cover.jpg", "lyrics": [{"start": 2.9, "end": 4.8, "en": "Red, red, I see red,", "zh": "红色，红色，我看见红色，"}, {"start": 4.8, "end": 8.4, "en": "A red apple on my bed.", "zh": "我床上有一个红苹果。"}, {"start": 8.9, "end": 12.0, "en": "Blue, blue, I see blue,", "zh": "蓝色，蓝色，我看见蓝色，"}, {"start": 12.0, "end": 15.5, "en": "A blue bird is singing too.", "zh": "一只蓝鸟也在唱歌。"}, {"start": 15.5, "end": 19.3, "en": "Yellow, yellow, the yellow sun,", "zh": "黄色，黄色，黄黄的太阳，"}, {"start": 19.8, "end": 22.9, "en": "Green, green, the grass is fun.", "zh": "绿色，绿色，草地真好玩。"}, {"start": 22.9, "end": 26.5, "en": "Pink and purple flowers grow,", "zh": "粉色和紫色的花儿在开放，"}, {"start": 26.5, "end": 30.0, "en": "Orange, orange, hello, hello!", "zh": "橙色，橙色，你好，你好！"}, {"start": 30.5, "end": 33.9, "en": "Red, blue, yellow, green,", "zh": "红、蓝、黄、绿，"}, {"start": 34.0, "end": 37.5, "en": "The prettiest colours I have seen!", "zh": "我见过最美的颜色！"}, {"start": 38.0, "end": 41.2, "en": "Pink, purple, orange, brown,", "zh": "粉、紫、橙、棕，"}, {"start": 41.2, "end": 44.9, "en": "Colours all around my town!", "zh": "我的小镇到处是颜色！"}, {"start": 48.4, "end": 52.1, "en": "Brown, brown, a brown bear,", "zh": "棕色，棕色，一只棕熊，"}, {"start": 52.1, "end": 55.7, "en": "Black, black, a black cat there.", "zh": "黑色，黑色，那儿有只黑猫。"}, {"start": 55.7, "end": 59.6, "en": "White, white, a white cloud high,", "zh": "白色，白色，高高的白云，"}, {"start": 59.6, "end": 62.9, "en": "Colours, colours in the sky!", "zh": "颜色，颜色，在天空里！"}, {"start": 63.4, "end": 66.6, "en": "Red, blue, yellow, green,", "zh": "红、蓝、黄、绿，"}, {"start": 66.6, "end": 70.1, "en": "The prettiest colours I have seen!", "zh": "我见过最美的颜色！"}, {"start": 70.6, "end": 73.9, "en": "Pink, purple, orange, brown,", "zh": "粉、紫、橙、棕，"}, {"start": 73.9, "end": 77.8, "en": "Colours all around my town!", "zh": "我的小镇到处是颜色！"}], "words": [{"en": "red", "zh": "红色", "ipa": "/red/", "start": 2.9, "end": 8.9, "image": "series/sing-with-lulu/01-colours/word-red.jpg"}, {"en": "blue", "zh": "蓝色", "ipa": "/bluː/", "start": 8.9, "end": 15.5, "image": "series/sing-with-lulu/01-colours/word-blue.jpg"}, {"en": "yellow", "zh": "黄色", "ipa": "/ˈjeləʊ/", "start": 15.5, "end": 19.8, "image": "series/sing-with-lulu/01-colours/word-yellow.jpg"}, {"en": "green", "zh": "绿色", "ipa": "/ɡriːn/", "start": 19.8, "end": 22.9, "image": "series/sing-with-lulu/01-colours/word-green.jpg"}, {"en": "pink", "zh": "粉色", "ipa": "/pɪŋk/", "start": 22.9, "end": 24.4, "image": "series/sing-with-lulu/01-colours/word-pink.jpg"}, {"en": "purple", "zh": "紫色", "ipa": "/ˈpɜːpl/", "start": 24.4, "end": 26.5, "image": "series/sing-with-lulu/01-colours/word-purple.jpg"}, {"en": "orange", "zh": "橙色", "ipa": "/ˈɒrɪndʒ/", "start": 26.5, "end": 30.0, "image": "series/sing-with-lulu/01-colours/word-orange.jpg"}, {"en": "colour", "zh": "颜色", "ipa": "/ˈkʌlər/", "start": 34.0, "end": 38.0, "image": "series/sing-with-lulu/01-colours/word-colour.jpg"}, {"en": "brown", "zh": "棕色", "ipa": "/braʊn/", "start": 38.0, "end": 41.2, "image": "series/sing-with-lulu/01-colours/word-brown.jpg"}, {"en": "black", "zh": "黑色", "ipa": "/blæk/", "start": 52.1, "end": 55.7, "image": "series/sing-with-lulu/01-colours/word-black.jpg"}, {"en": "white", "zh": "白色", "ipa": "/waɪt/", "start": 55.7, "end": 59.6, "image": "series/sing-with-lulu/01-colours/word-white.jpg"}], "spell": [{"w": "red", "zh": "红色", "image": "series/sing-with-lulu/01-colours/word-red.jpg", "start": 2.9, "end": 8.9, "lyric": "Red, red, I see red,"}, {"w": "blue", "zh": "蓝色", "image": "series/sing-with-lulu/01-colours/word-blue.jpg", "start": 8.9, "end": 15.5, "lyric": "Blue, blue, I see blue,"}, {"w": "yellow", "zh": "黄色", "image": "series/sing-with-lulu/01-colours/word-yellow.jpg", "start": 15.5, "end": 19.8, "lyric": "Yellow, yellow, the yellow sun,"}, {"w": "green", "zh": "绿色", "image": "series/sing-with-lulu/01-colours/word-green.jpg", "start": 19.8, "end": 22.9, "lyric": "Green, green, the grass is fun."}, {"w": "pink", "zh": "粉色", "image": "series/sing-with-lulu/01-colours/word-pink.jpg", "start": 22.9, "end": 24.4, "lyric": "Pink and purple flowers grow,"}, {"w": "purple", "zh": "紫色", "image": "series/sing-with-lulu/01-colours/word-purple.jpg", "start": 24.4, "end": 26.5, "lyric": ""}, {"w": "orange", "zh": "橙色", "image": "series/sing-with-lulu/01-colours/word-orange.jpg", "start": 26.5, "end": 30.0, "lyric": "Orange, orange, hello, hello!"}, {"w": "colour", "zh": "颜色", "image": "series/sing-with-lulu/01-colours/word-colour.jpg", "start": 34.0, "end": 38.0, "lyric": "The prettiest colours I have seen!"}, {"w": "brown", "zh": "棕色", "image": "series/sing-with-lulu/01-colours/word-brown.jpg", "start": 38.0, "end": 41.2, "lyric": "Pink, purple, orange, brown,"}, {"w": "black", "zh": "黑色", "image": "series/sing-with-lulu/01-colours/word-black.jpg", "start": 52.1, "end": 55.7, "lyric": "Black, black, a black cat there."}, {"w": "white", "zh": "白色", "image": "series/sing-with-lulu/01-colours/word-white.jpg", "start": 55.7, "end": 59.6, "lyric": "White, white, a white cloud high,"}], "game": false}, {"id": "lulu-02", "series": "sing-with-lulu", "unit": "首", "no": 2, "color": {"en": "Numbers Song", "zh": "数字与时间", "hex": "#D93A3A"}, "title": {"en": "Numbers Song", "zh": "数字与时间"}, "landscape": true, "duration": 96.0, "video": "", "videoWide": "", "audio": "series/sing-with-lulu/02-numbers/02-numbers.mp3", "cover": "series/sing-with-lulu/02-numbers/cover.jpg", "poster": "series/sing-with-lulu/02-numbers/cover.jpg", "lyrics": [{"start": 2.0, "end": 3.8, "en": "One, one, two, two,", "zh": "一，一，二，二，"}, {"start": 3.8, "end": 5.7, "en": "Three, three, four, four.", "zh": "三，三，四，四。"}, {"start": 5.9, "end": 7.4, "en": "One, two, three, four,", "zh": "一、二、三、四，"}, {"start": 7.4, "end": 9.0, "en": "One, two, three, four!", "zh": "一、二、三、四！"}, {"start": 9.2, "end": 10.9, "en": "Five, five, six, six,", "zh": "五，五，六，六，"}, {"start": 11.1, "end": 12.7, "en": "Seven, seven, eight, eight.", "zh": "七，七，八，八。"}, {"start": 12.7, "end": 14.4, "en": "Five, six, seven, eight,", "zh": "五、六、七、八，"}, {"start": 14.4, "end": 16.0, "en": "Nine, nine, ten, ten!", "zh": "九，九，十，十！"}, {"start": 16.2, "end": 17.8, "en": "It's two o'clock, two o'clock,", "zh": "两点钟了，两点钟，"}, {"start": 17.9, "end": 19.5, "en": "It's ten o'clock, ten o'clock!", "zh": "十点钟了，十点钟！"}, {"start": 19.6, "end": 21.4, "en": "How old are you? Six years old,", "zh": "你几岁了？六岁，"}, {"start": 21.4, "end": 23.0, "en": "Six years old, six years old!", "zh": "六岁，六岁！"}, {"start": 29.6, "end": 33.5, "en": "This year, this year, how old am I?", "zh": "今年，今年，我几岁？"}, {"start": 33.7, "end": 37.0, "en": "I am eight years old!", "zh": "我八岁了！"}, {"start": 37.1, "end": 38.7, "en": "It's two o'clock, two o'clock,", "zh": "两点钟了，两点钟，"}, {"start": 38.9, "end": 40.4, "en": "It's ten o'clock, ten o'clock!", "zh": "十点钟了，十点钟！"}, {"start": 40.4, "end": 42.4, "en": "How old are you? Six years old,", "zh": "你几岁了？六岁，"}, {"start": 42.4, "end": 44.0, "en": "Six years old, six years old!", "zh": "六岁，六岁！"}, {"start": 44.0, "end": 47.5, "en": "One, two, three, four,", "zh": "一、二、三、四，"}, {"start": 47.7, "end": 49.3, "en": "One, two, three, four!", "zh": "一、二、三、四！"}, {"start": 49.3, "end": 51.0, "en": "One, two, three, four,", "zh": "一、二、三、四，"}, {"start": 51.1, "end": 52.8, "en": "Five, five, six, six,", "zh": "五，五，六，六，"}, {"start": 53.0, "end": 54.5, "en": "Seven, seven, eight, eight.", "zh": "七，七，八，八。"}, {"start": 54.5, "end": 56.2, "en": "Five, six, seven, eight,", "zh": "五、六、七、八，"}, {"start": 56.2, "end": 58.0, "en": "Nine, nine, ten, ten!", "zh": "九，九，十，十！"}, {"start": 58.0, "end": 59.6, "en": "It's two o'clock, two o'clock,", "zh": "两点钟了，两点钟，"}, {"start": 59.7, "end": 61.3, "en": "It's ten o'clock, ten o'clock!", "zh": "十点钟了，十点钟！"}, {"start": 61.4, "end": 63.2, "en": "How old are you? Six years old,", "zh": "你几岁了？六岁，"}, {"start": 63.2, "end": 64.8, "en": "Six years old, six years old!", "zh": "六岁，六岁！"}, {"start": 64.8, "end": 67.9, "en": "My sister is five years old,", "zh": "妹妹五岁了，"}, {"start": 67.9, "end": 71.5, "en": "My brother is nine years old.", "zh": "哥哥九岁了。"}, {"start": 71.5, "end": 75.3, "en": "This year, this year, how old am I?", "zh": "今年，今年，我几岁？"}, {"start": 75.7, "end": 78.7, "en": "I am eight years old!", "zh": "我八岁了！"}, {"start": 78.7, "end": 80.6, "en": "It's two o'clock, two o'clock,", "zh": "两点钟了，两点钟，"}, {"start": 80.8, "end": 82.4, "en": "It's ten o'clock, ten o'clock!", "zh": "十点钟了，十点钟！"}, {"start": 82.5, "end": 84.3, "en": "How old are you? Six years old,", "zh": "你几岁了？六岁，"}, {"start": 85.1, "end": 91.7, "en": "Six years old, six years old!", "zh": "六岁，六岁！"}], "words": [{"en": "one", "zh": "一", "ipa": "/wʌn/", "start": 2.0, "end": 3.1, "image": "series/sing-with-lulu/02-numbers/word-one.jpg"}, {"en": "two", "zh": "二", "ipa": "/tuː/", "start": 3.1, "end": 3.8, "image": "series/sing-with-lulu/02-numbers/word-two.jpg"}, {"en": "three", "zh": "三", "ipa": "/θriː/", "start": 3.8, "end": 5.0, "image": "series/sing-with-lulu/02-numbers/word-three.jpg"}, {"en": "four", "zh": "四", "ipa": "/fɔː(r)/", "start": 5.0, "end": 9.2, "image": "series/sing-with-lulu/02-numbers/word-four.jpg"}, {"en": "five", "zh": "五", "ipa": "/faɪv/", "start": 9.2, "end": 10.2, "image": "series/sing-with-lulu/02-numbers/word-five.jpg"}, {"en": "six", "zh": "六", "ipa": "/sɪks/", "start": 10.2, "end": 11.1, "image": "series/sing-with-lulu/02-numbers/word-six.jpg"}, {"en": "seven", "zh": "七", "ipa": "/ˈsevn/", "start": 11.1, "end": 14.4, "image": "series/sing-with-lulu/02-numbers/word-seven.jpg"}, {"en": "nine", "zh": "九", "ipa": "/naɪn/", "start": 14.4, "end": 15.0, "image": "series/sing-with-lulu/02-numbers/word-nine.jpg"}, {"en": "ten", "zh": "十", "ipa": "/ten/", "start": 15.0, "end": 16.2, "image": "series/sing-with-lulu/02-numbers/word-ten.jpg"}, {"en": "o'clock", "zh": "…点钟", "ipa": "/əˈklɒk/", "start": 16.2, "end": 17.8, "image": "series/sing-with-lulu/02-numbers/word-o-clock.jpg"}, {"en": "ten o'clock", "zh": "十点钟", "ipa": "/ten əˈklɒk/", "start": 17.9, "end": 19.6, "image": "series/sing-with-lulu/02-numbers/word-ten-oclock.jpg"}, {"en": "year", "zh": "年", "ipa": "/jɪə(r)/", "start": 19.6, "end": 23.0, "image": "series/sing-with-lulu/02-numbers/word-year.jpg"}, {"en": "old", "zh": "……岁的", "ipa": "/əʊld/", "start": 64.8, "end": 75.3, "image": "series/sing-with-lulu/02-numbers/word-old.jpg"}, {"en": "eight", "zh": "八", "ipa": "/eɪt/", "start": 33.7, "end": 37.0, "image": "series/sing-with-lulu/02-numbers/word-eight.jpg"}], "spell": [{"w": "one", "zh": "一", "image": "series/sing-with-lulu/02-numbers/word-one.jpg", "start": 2.0, "end": 3.1, "lyric": "One, one, two, two,"}, {"w": "two", "zh": "二", "image": "series/sing-with-lulu/02-numbers/word-two.jpg", "start": 3.1, "end": 3.8, "lyric": ""}, {"w": "three", "zh": "三", "image": "series/sing-with-lulu/02-numbers/word-three.jpg", "start": 3.8, "end": 5.0, "lyric": "Three, three, four, four."}, {"w": "four", "zh": "四", "image": "series/sing-with-lulu/02-numbers/word-four.jpg", "start": 5.0, "end": 9.2, "lyric": "One, two, three, four,"}, {"w": "five", "zh": "五", "image": "series/sing-with-lulu/02-numbers/word-five.jpg", "start": 9.2, "end": 10.2, "lyric": "Five, five, six, six,"}, {"w": "six", "zh": "六", "image": "series/sing-with-lulu/02-numbers/word-six.jpg", "start": 10.2, "end": 11.1, "lyric": ""}, {"w": "seven", "zh": "七", "image": "series/sing-with-lulu/02-numbers/word-seven.jpg", "start": 11.1, "end": 14.4, "lyric": "Seven, seven, eight, eight."}, {"w": "nine", "zh": "九", "image": "series/sing-with-lulu/02-numbers/word-nine.jpg", "start": 14.4, "end": 15.0, "lyric": "Nine, nine, ten, ten!"}, {"w": "ten", "zh": "十", "image": "series/sing-with-lulu/02-numbers/word-ten.jpg", "start": 15.0, "end": 16.2, "lyric": ""}, {"w": "year", "zh": "年", "image": "series/sing-with-lulu/02-numbers/word-year.jpg", "start": 19.6, "end": 23.0, "lyric": "How old are you? Six years old,"}, {"w": "old", "zh": "……岁的", "image": "series/sing-with-lulu/02-numbers/word-old.jpg", "start": 64.8, "end": 75.3, "lyric": "My sister is five years old,"}, {"w": "eight", "zh": "八", "image": "series/sing-with-lulu/02-numbers/word-eight.jpg", "start": 33.7, "end": 37.0, "lyric": "I am eight years old!"}], "game": false}, {"id": "lulu-03", "series": "sing-with-lulu", "unit": "首", "no": 3, "color": {"en": "My Family", "zh": "我的家人", "hex": "#D93A3A"}, "title": {"en": "My Family", "zh": "我的家人"}, "landscape": true, "duration": 84.8, "video": "", "videoWide": "", "audio": "series/sing-with-lulu/03-my-family/03-my-family.mp3", "cover": "series/sing-with-lulu/03-my-family/cover.jpg", "poster": "series/sing-with-lulu/03-my-family/cover.jpg", "lyrics": [{"start": 2.2, "end": 5.9, "en": "Father, father, this is my father,", "zh": "爸爸，爸爸，这是我的爸爸，"}, {"start": 5.9, "end": 9.9, "en": "I call him dad, I call him dad.", "zh": "我叫他爸爸，我叫他爸爸。"}, {"start": 9.9, "end": 13.9, "en": "Mother, mother, this is my mother,", "zh": "妈妈，妈妈，这是我的妈妈，"}, {"start": 13.9, "end": 17.8, "en": "I call her mum, I call her mum.", "zh": "我叫她妈妈，我叫她妈妈。"}, {"start": 17.8, "end": 22.1, "en": "This is my family, my family,", "zh": "这是我的家，我的家，"}, {"start": 23.0, "end": 25.8, "en": "Dad and mum and me, and me!", "zh": "爸爸妈妈和我，还有我！"}, {"start": 25.8, "end": 30.5, "en": "My family loves us, loves us,", "zh": "家人爱我们，爱我们，"}, {"start": 31.6, "end": 33.8, "en": "Father, mother, baby and me!", "zh": "爸爸、妈妈、宝宝和我！"}, {"start": 34.8, "end": 38.9, "en": "Brother, brother, this is my brother,", "zh": "哥哥，哥哥，这是我的哥哥，"}, {"start": 38.9, "end": 42.9, "en": "I love my brother, my brother.", "zh": "我爱我的哥哥，我的哥哥。"}, {"start": 42.9, "end": 46.9, "en": "Sister, sister, this is my sister,", "zh": "妹妹，妹妹，这是我的妹妹，"}, {"start": 46.9, "end": 50.9, "en": "I love my sister, my sister.", "zh": "我爱我的妹妹，我的妹妹。"}, {"start": 52.2, "end": 55.9, "en": "Baby, baby, look at the baby,", "zh": "宝宝，宝宝，看看宝宝，"}, {"start": 55.9, "end": 59.7, "en": "The baby looks at me, at me.", "zh": "宝宝看着我，看着我。"}, {"start": 59.7, "end": 63.9, "en": "Baby, baby, come to me,", "zh": "宝宝，宝宝，到我这儿来，"}, {"start": 63.9, "end": 67.4, "en": "The baby is in my family.", "zh": "宝宝是我家的一员。"}, {"start": 67.4, "end": 72.0, "en": "This is my family, my family,", "zh": "这是我的家，我的家，"}, {"start": 72.0, "end": 74.9, "en": "Dad and mum and me, and me!", "zh": "爸爸妈妈和我，还有我！"}, {"start": 74.9, "end": 78.3, "en": "My family loves us, loves us,", "zh": "家人爱我们，爱我们，"}, {"start": 80.3, "end": 82.7, "en": "Father, mother, baby and me!", "zh": "爸爸、妈妈、宝宝和我！"}], "words": [{"en": "father", "zh": "父亲", "ipa": "/ˈfɑːðər/", "start": 2.2, "end": 5.9, "image": "series/sing-with-lulu/03-my-family/word-father.jpg"}, {"en": "dad", "zh": "爸爸", "ipa": "/dæd/", "start": 5.9, "end": 9.9, "image": "series/sing-with-lulu/03-my-family/word-dad.jpg"}, {"en": "mother", "zh": "母亲", "ipa": "/ˈmʌðər/", "start": 9.9, "end": 13.9, "image": "series/sing-with-lulu/03-my-family/word-mother.jpg"}, {"en": "mum", "zh": "妈妈", "ipa": "/mʌm/", "start": 13.9, "end": 17.8, "image": "series/sing-with-lulu/03-my-family/word-mum.jpg"}, {"en": "family", "zh": "家庭", "ipa": "/ˈfæməli/", "start": 17.8, "end": 23.0, "image": "series/sing-with-lulu/03-my-family/word-family.jpg"}, {"en": "me", "zh": "我", "ipa": "/miː/", "start": 23.0, "end": 25.8, "image": "series/sing-with-lulu/03-my-family/word-me.jpg"}, {"en": "us", "zh": "我们", "ipa": "/ʌs/", "start": 25.8, "end": 34.8, "image": "series/sing-with-lulu/03-my-family/word-us.jpg"}, {"en": "brother", "zh": "哥哥/弟弟", "ipa": "/ˈbrʌðər/", "start": 34.8, "end": 42.9, "image": "series/sing-with-lulu/03-my-family/word-brother.jpg"}, {"en": "sister", "zh": "姐姐/妹妹", "ipa": "/ˈsɪstər/", "start": 42.9, "end": 52.2, "image": "series/sing-with-lulu/03-my-family/word-sister.jpg"}, {"en": "baby", "zh": "宝宝", "ipa": "/ˈbeɪbi/", "start": 52.2, "end": 67.4, "image": "series/sing-with-lulu/03-my-family/word-baby.jpg"}], "spell": [{"w": "father", "zh": "父亲", "image": "series/sing-with-lulu/03-my-family/word-father.jpg", "start": 2.2, "end": 5.9, "lyric": "Father, father, this is my father,"}, {"w": "dad", "zh": "爸爸", "image": "series/sing-with-lulu/03-my-family/word-dad.jpg", "start": 5.9, "end": 9.9, "lyric": "I call him dad, I call him dad."}, {"w": "mother", "zh": "母亲", "image": "series/sing-with-lulu/03-my-family/word-mother.jpg", "start": 9.9, "end": 13.9, "lyric": "Mother, mother, this is my mother,"}, {"w": "mum", "zh": "妈妈", "image": "series/sing-with-lulu/03-my-family/word-mum.jpg", "start": 13.9, "end": 17.8, "lyric": "I call her mum, I call her mum."}, {"w": "family", "zh": "家庭", "image": "series/sing-with-lulu/03-my-family/word-family.jpg", "start": 17.8, "end": 23.0, "lyric": "This is my family, my family,"}, {"w": "me", "zh": "我", "image": "series/sing-with-lulu/03-my-family/word-me.jpg", "start": 23.0, "end": 25.8, "lyric": "Dad and mum and me, and me!"}, {"w": "us", "zh": "我们", "image": "series/sing-with-lulu/03-my-family/word-us.jpg", "start": 25.8, "end": 34.8, "lyric": "My family loves us, loves us,"}, {"w": "sister", "zh": "姐姐/妹妹", "image": "series/sing-with-lulu/03-my-family/word-sister.jpg", "start": 42.9, "end": 52.2, "lyric": "Sister, sister, this is my sister,"}, {"w": "baby", "zh": "宝宝", "image": "series/sing-with-lulu/03-my-family/word-baby.jpg", "start": 52.2, "end": 67.4, "lyric": "Baby, baby, look at the baby,"}], "game": false}, {"id": "lulu-04", "series": "sing-with-lulu", "unit": "首", "no": 4, "color": {"en": "Grandpa and Grandma", "zh": "爷爷奶奶和亲戚", "hex": "#D93A3A"}, "title": {"en": "Grandpa and Grandma", "zh": "爷爷奶奶和亲戚"}, "landscape": true, "duration": 71.2, "video": "", "videoWide": "", "audio": "series/sing-with-lulu/04-grandpa-grandma/04-grandpa-grandma.mp3", "cover": "series/sing-with-lulu/04-grandpa-grandma/cover.jpg", "poster": "series/sing-with-lulu/04-grandpa-grandma/cover.jpg", "lyrics": [{"start": 0.7, "end": 4.2, "en": "This is my grandfather, grandfather,", "zh": "这是我的祖父，祖父，"}, {"start": 4.9, "end": 7.5, "en": "I call him grandpa, grandpa.", "zh": "我叫他爷爷，爷爷。"}, {"start": 8.0, "end": 10.8, "en": "This is my grandmother, grandmother,", "zh": "这是我的祖母，祖母，"}, {"start": 11.4, "end": 14.5, "en": "I call her grandma, grandma.", "zh": "我叫她奶奶，奶奶。"}, {"start": 15.1, "end": 18.0, "en": "I love them, I love them,", "zh": "我爱他们，我爱他们，"}, {"start": 18.2, "end": 21.6, "en": "Grandfather, grandmother, I love them!", "zh": "祖父、祖母，我爱他们！"}, {"start": 22.1, "end": 25.0, "en": "Aunt and uncle, I love them,", "zh": "阿姨和叔叔，我爱他们，"}, {"start": 25.0, "end": 28.1, "en": "I love them, I love them!", "zh": "我爱他们，我爱他们！"}, {"start": 28.1, "end": 31.3, "en": "This is my aunt, my aunt,", "zh": "这是我的阿姨，我的阿姨，"}, {"start": 31.3, "end": 34.6, "en": "Aunt, aunt, I love my aunt.", "zh": "阿姨，阿姨，我爱我的阿姨。"}, {"start": 34.6, "end": 38.4, "en": "This is my uncle, my uncle,", "zh": "这是我的叔叔，我的叔叔，"}, {"start": 38.6, "end": 41.8, "en": "Uncle, uncle, I love my uncle.", "zh": "叔叔，叔叔，我爱我的叔叔。"}, {"start": 41.8, "end": 45.5, "en": "This is my cousin, my cousin,", "zh": "这是我的表弟，我的表弟，"}, {"start": 46.1, "end": 48.8, "en": "Cousin, cousin, I love my cousin.", "zh": "表弟，表弟，我爱我的表弟。"}, {"start": 48.8, "end": 52.3, "en": "Grandpa, grandma, and my cousin,", "zh": "爷爷、奶奶，还有我的表弟，"}, {"start": 52.3, "end": 55.7, "en": "I love them, I love them!", "zh": "我爱他们，我爱他们！"}, {"start": 55.7, "end": 59.3, "en": "I love them, I love them,", "zh": "我爱他们，我爱他们，"}, {"start": 59.5, "end": 63.0, "en": "Grandfather, grandmother, I love them!", "zh": "祖父、祖母，我爱他们！"}, {"start": 63.5, "end": 66.0, "en": "Aunt and uncle, I love them,", "zh": "阿姨和叔叔，我爱他们，"}, {"start": 66.2, "end": 69.2, "en": "I love them, I love them!", "zh": "我爱他们，我爱他们！"}], "words": [{"en": "grandfather", "zh": "祖父／外祖父", "ipa": "/ˈɡrænfɑːðə(r)/", "start": 0.7, "end": 4.9, "image": "series/sing-with-lulu/04-grandpa-grandma/word-grandfather.jpg"}, {"en": "grandpa", "zh": "爷爷／外公", "ipa": "/ˈɡrænpɑː/", "start": 4.9, "end": 8.0, "image": "series/sing-with-lulu/04-grandpa-grandma/word-grandpa.jpg"}, {"en": "grandmother", "zh": "祖母／外祖母", "ipa": "/ˈɡrænmʌðə(r)/", "start": 8.0, "end": 11.4, "image": "series/sing-with-lulu/04-grandpa-grandma/word-grandmother.jpg"}, {"en": "grandma", "zh": "奶奶／外婆", "ipa": "/ˈɡrænmɑː/", "start": 11.4, "end": 15.1, "image": "series/sing-with-lulu/04-grandpa-grandma/word-grandma.jpg"}, {"en": "them", "zh": "他们", "ipa": "/ðem/", "start": 15.1, "end": 22.1, "image": "series/sing-with-lulu/04-grandpa-grandma/word-them.jpg"}, {"en": "aunt", "zh": "阿姨／姑姑", "ipa": "/ɑːnt/", "start": 28.1, "end": 34.6, "image": "series/sing-with-lulu/04-grandpa-grandma/word-aunt.jpg"}, {"en": "uncle", "zh": "叔叔／舅舅", "ipa": "/ˈʌŋkl/", "start": 34.6, "end": 41.8, "image": "series/sing-with-lulu/04-grandpa-grandma/word-uncle.jpg"}, {"en": "cousin", "zh": "表亲／堂亲", "ipa": "/ˈkʌzn/", "start": 41.8, "end": 52.3, "image": "series/sing-with-lulu/04-grandpa-grandma/word-cousin.jpg"}], "spell": [{"w": "them", "zh": "他们", "image": "series/sing-with-lulu/04-grandpa-grandma/word-them.jpg", "start": 15.1, "end": 22.1, "lyric": "I love them, I love them,"}, {"w": "aunt", "zh": "阿姨／姑姑", "image": "series/sing-with-lulu/04-grandpa-grandma/word-aunt.jpg", "start": 28.1, "end": 34.6, "lyric": "This is my aunt, my aunt,"}, {"w": "uncle", "zh": "叔叔／舅舅", "image": "series/sing-with-lulu/04-grandpa-grandma/word-uncle.jpg", "start": 34.6, "end": 41.8, "lyric": "This is my uncle, my uncle,"}, {"w": "cousin", "zh": "表亲／堂亲", "image": "series/sing-with-lulu/04-grandpa-grandma/word-cousin.jpg", "start": 41.8, "end": 52.3, "lyric": "This is my cousin, my cousin,"}], "game": false}, {"id": "lulu-05", "series": "sing-with-lulu", "unit": "首", "no": 5, "color": {"en": "At the Zoo", "zh": "去动物园", "hex": "#D93A3A"}, "title": {"en": "At the Zoo", "zh": "去动物园"}, "landscape": true, "duration": 70.0, "video": "", "videoWide": "", "audio": "series/sing-with-lulu/05-at-the-zoo/05-at-the-zoo.mp3", "cover": "series/sing-with-lulu/05-at-the-zoo/cover.jpg", "poster": "series/sing-with-lulu/05-at-the-zoo/cover.jpg", "lyrics": [{"start": 1.2, "end": 5.0, "en": "Lion, lion, I see a lion,", "zh": "狮子，狮子，我看见一只狮子，"}, {"start": 5.0, "end": 8.5, "en": "Tiger, tiger, I see a tiger.", "zh": "老虎，老虎，我看见一只老虎。"}, {"start": 8.5, "end": 11.4, "en": "A lion and a tiger at the zoo,", "zh": "动物园里有狮子和老虎，"}, {"start": 11.4, "end": 15.7, "en": "At the zoo, at the zoo!", "zh": "在动物园，在动物园！"}, {"start": 15.7, "end": 18.4, "en": "Come to the zoo, come to the zoo,", "zh": "来动物园，来动物园，"}, {"start": 18.4, "end": 21.4, "en": "See an animal, see an animal!", "zh": "看动物，看动物！"}, {"start": 22.0, "end": 25.0, "en": "Zoo, zoo, at the zoo,", "zh": "动物园，动物园，在动物园，"}, {"start": 25.0, "end": 27.8, "en": "I see an animal at the zoo!", "zh": "我在动物园看见动物！"}, {"start": 27.8, "end": 32.2, "en": "Elephant, elephant, I see an elephant,", "zh": "大象，大象，我看见一头大象，"}, {"start": 32.7, "end": 35.6, "en": "Monkey, monkey, I see a monkey.", "zh": "猴子，猴子，我看见一只猴子。"}, {"start": 35.8, "end": 38.6, "en": "Giraffe, giraffe, I see a giraffe,", "zh": "长颈鹿，长颈鹿，我看见一只长颈鹿，"}, {"start": 39.0, "end": 42.4, "en": "Panda, panda, I see a panda.", "zh": "熊猫，熊猫，我看见一只熊猫。"}, {"start": 42.5, "end": 46.0, "en": "Red panda, red panda, I see a red panda,", "zh": "小熊猫，小熊猫，我看见一只小熊猫，"}, {"start": 46.1, "end": 49.2, "en": "Bear, bear, I see a bear.", "zh": "熊，熊，我看见一只熊。"}, {"start": 49.6, "end": 52.4, "en": "Fox, fox, I see a fox,", "zh": "狐狸，狐狸，我看见一只狐狸，"}, {"start": 52.9, "end": 55.8, "en": "Animals, animals, at the zoo!", "zh": "动物们，动物们，在动物园！"}, {"start": 55.8, "end": 59.3, "en": "Come to the zoo, come to the zoo,", "zh": "来动物园，来动物园，"}, {"start": 59.6, "end": 62.3, "en": "See an animal, see an animal!", "zh": "看动物，看动物！"}, {"start": 62.3, "end": 65.9, "en": "Zoo, zoo, at the zoo,", "zh": "动物园，动物园，在动物园，"}, {"start": 66.1, "end": 68.5, "en": "I see an animal at the zoo!", "zh": "我在动物园看见动物！"}], "words": [{"en": "lion", "zh": "狮子", "ipa": "/ˈlaɪən/", "start": 1.2, "end": 5.0, "image": "series/sing-with-lulu/05-at-the-zoo/word-lion.jpg"}, {"en": "tiger", "zh": "老虎", "ipa": "/ˈtaɪɡə(r)/", "start": 5.0, "end": 11.4, "image": "series/sing-with-lulu/05-at-the-zoo/word-tiger.jpg"}, {"en": "zoo", "zh": "动物园", "ipa": "/zuː/", "start": 11.4, "end": 18.4, "image": "series/sing-with-lulu/05-at-the-zoo/word-zoo.jpg"}, {"en": "animal", "zh": "动物", "ipa": "/ˈænɪml/", "start": 18.4, "end": 21.4, "image": "series/sing-with-lulu/05-at-the-zoo/word-animal.jpg"}, {"en": "elephant", "zh": "大象", "ipa": "/ˈelɪfənt/", "start": 27.8, "end": 32.7, "image": "series/sing-with-lulu/05-at-the-zoo/word-elephant.jpg"}, {"en": "monkey", "zh": "猴子", "ipa": "/ˈmʌŋki/", "start": 32.7, "end": 35.8, "image": "series/sing-with-lulu/05-at-the-zoo/word-monkey.jpg"}, {"en": "giraffe", "zh": "长颈鹿", "ipa": "/dʒəˈrɑːf/", "start": 35.8, "end": 39.0, "image": "series/sing-with-lulu/05-at-the-zoo/word-giraffe.jpg"}, {"en": "panda", "zh": "熊猫", "ipa": "/ˈpændə/", "start": 39.0, "end": 42.5, "image": "series/sing-with-lulu/05-at-the-zoo/word-panda.jpg"}, {"en": "red panda", "zh": "小熊猫", "ipa": "/red ˈpændə/", "start": 42.5, "end": 46.1, "image": "series/sing-with-lulu/05-at-the-zoo/word-red-panda.jpg"}, {"en": "bear", "zh": "熊", "ipa": "/beə(r)/", "start": 46.1, "end": 49.6, "image": "series/sing-with-lulu/05-at-the-zoo/word-bear.jpg"}, {"en": "fox", "zh": "狐狸", "ipa": "/fɒks/", "start": 49.6, "end": 52.4, "image": "series/sing-with-lulu/05-at-the-zoo/word-fox.jpg"}], "spell": [{"w": "lion", "zh": "狮子", "image": "series/sing-with-lulu/05-at-the-zoo/word-lion.jpg", "start": 1.2, "end": 5.0, "lyric": "Lion, lion, I see a lion,"}, {"w": "tiger", "zh": "老虎", "image": "series/sing-with-lulu/05-at-the-zoo/word-tiger.jpg", "start": 5.0, "end": 11.4, "lyric": "Tiger, tiger, I see a tiger."}, {"w": "zoo", "zh": "动物园", "image": "series/sing-with-lulu/05-at-the-zoo/word-zoo.jpg", "start": 11.4, "end": 18.4, "lyric": "At the zoo, at the zoo!"}, {"w": "animal", "zh": "动物", "image": "series/sing-with-lulu/05-at-the-zoo/word-animal.jpg", "start": 18.4, "end": 21.4, "lyric": "See an animal, see an animal!"}, {"w": "monkey", "zh": "猴子", "image": "series/sing-with-lulu/05-at-the-zoo/word-monkey.jpg", "start": 32.7, "end": 35.8, "lyric": "Monkey, monkey, I see a monkey."}, {"w": "panda", "zh": "熊猫", "image": "series/sing-with-lulu/05-at-the-zoo/word-panda.jpg", "start": 39.0, "end": 42.5, "lyric": "Panda, panda, I see a panda."}, {"w": "bear", "zh": "熊", "image": "series/sing-with-lulu/05-at-the-zoo/word-bear.jpg", "start": 46.1, "end": 49.6, "lyric": "Bear, bear, I see a bear."}, {"w": "fox", "zh": "狐狸", "image": "series/sing-with-lulu/05-at-the-zoo/word-fox.jpg", "start": 49.6, "end": 52.4, "lyric": "Fox, fox, I see a fox,"}], "game": false}, {"id": "lulu-06", "series": "sing-with-lulu", "unit": "首", "no": 6, "color": {"en": "Pets and the Farm", "zh": "宠物和农场", "hex": "#D93A3A"}, "title": {"en": "Pets and the Farm", "zh": "宠物和农场"}, "landscape": true, "duration": 70.8, "video": "", "videoWide": "", "audio": "series/sing-with-lulu/06-pets-farm/06-pets-farm.mp3", "cover": "series/sing-with-lulu/06-pets-farm/cover.jpg", "poster": "series/sing-with-lulu/06-pets-farm/cover.jpg", "lyrics": [{"start": 0.0, "end": 4.1, "en": "I have a pet, I have a pet,", "zh": "我有一只宠物，我有一只宠物，"}, {"start": 4.1, "end": 7.9, "en": "A cute, cute pet!", "zh": "一只可爱可爱的宠物！"}, {"start": 7.9, "end": 11.6, "en": "Cat, cat, a cute cat,", "zh": "猫，猫，一只可爱的猫，"}, {"start": 11.6, "end": 14.9, "en": "My pet is a cat, a cat.", "zh": "我的宠物是一只猫，一只猫。"}, {"start": 15.4, "end": 19.2, "en": "Pet, pet, I have a pet,", "zh": "宠物，宠物，我有一只宠物，"}, {"start": 19.2, "end": 21.3, "en": "A cute, cute, cute pet!", "zh": "一只可爱可爱可爱的宠物！"}, {"start": 21.3, "end": 25.1, "en": "On the farm, on the farm,", "zh": "在农场，在农场，"}, {"start": 25.1, "end": 28.6, "en": "A cute pet on the farm!", "zh": "农场里一只可爱的宠物！"}, {"start": 28.6, "end": 32.1, "en": "Dog, dog, a cute dog,", "zh": "狗，狗，一只可爱的狗，"}, {"start": 32.1, "end": 34.9, "en": "My pet is a dog, a dog.", "zh": "我的宠物是一只狗，一只狗。"}, {"start": 35.8, "end": 38.8, "en": "Fish, fish, a cute fish,", "zh": "鱼，鱼，一条可爱的鱼，"}, {"start": 38.8, "end": 42.2, "en": "My pet is a fish, a fish.", "zh": "我的宠物是一条鱼，一条鱼。"}, {"start": 42.2, "end": 45.9, "en": "Bird, bird, I see a bird,", "zh": "鸟，鸟，我看见一只鸟，"}, {"start": 45.9, "end": 49.2, "en": "A cute bird, a cute bird.", "zh": "一只可爱的鸟，一只可爱的鸟。"}, {"start": 49.2, "end": 52.7, "en": "Rabbit, rabbit, I see a rabbit,", "zh": "兔子，兔子，我看见一只兔子，"}, {"start": 52.7, "end": 56.0, "en": "Duck, duck, a duck on the farm!", "zh": "鸭子，鸭子，农场里有一只鸭子！"}, {"start": 56.0, "end": 59.5, "en": "Pet, pet, I have a pet,", "zh": "宠物，宠物，我有一只宠物，"}, {"start": 59.5, "end": 62.1, "en": "A cute, cute, cute pet!", "zh": "一只可爱可爱可爱的宠物！"}, {"start": 62.1, "end": 65.8, "en": "On the farm, on the farm,", "zh": "在农场，在农场，"}, {"start": 65.8, "end": 68.8, "en": "A cute pet on the farm!", "zh": "农场里一只可爱的宠物！"}], "words": [{"en": "pet", "zh": "宠物", "ipa": "/pet/", "start": 0.0, "end": 4.1, "image": "series/sing-with-lulu/06-pets-farm/word-pet.jpg"}, {"en": "cute", "zh": "可爱的", "ipa": "/kjuːt/", "start": 4.1, "end": 7.9, "image": "series/sing-with-lulu/06-pets-farm/word-cute.jpg"}, {"en": "cat", "zh": "猫", "ipa": "/kæt/", "start": 7.9, "end": 14.9, "image": "series/sing-with-lulu/06-pets-farm/word-cat.jpg"}, {"en": "farm", "zh": "农场", "ipa": "/fɑːm/", "start": 21.3, "end": 28.6, "image": "series/sing-with-lulu/06-pets-farm/word-farm.jpg"}, {"en": "dog", "zh": "狗", "ipa": "/dɒɡ/", "start": 28.6, "end": 35.8, "image": "series/sing-with-lulu/06-pets-farm/word-dog.jpg"}, {"en": "fish", "zh": "鱼", "ipa": "/fɪʃ/", "start": 35.8, "end": 42.2, "image": "series/sing-with-lulu/06-pets-farm/word-fish.jpg"}, {"en": "bird", "zh": "鸟", "ipa": "/bɜːd/", "start": 42.2, "end": 49.2, "image": "series/sing-with-lulu/06-pets-farm/word-bird.jpg"}, {"en": "rabbit", "zh": "兔子", "ipa": "/ˈræbɪt/", "start": 49.2, "end": 52.7, "image": "series/sing-with-lulu/06-pets-farm/word-rabbit.jpg"}, {"en": "duck", "zh": "鸭子", "ipa": "/dʌk/", "start": 52.7, "end": 56.0, "image": "series/sing-with-lulu/06-pets-farm/word-duck.jpg"}], "spell": [{"w": "pet", "zh": "宠物", "image": "series/sing-with-lulu/06-pets-farm/word-pet.jpg", "start": 0.0, "end": 4.1, "lyric": "I have a pet, I have a pet,"}, {"w": "cute", "zh": "可爱的", "image": "series/sing-with-lulu/06-pets-farm/word-cute.jpg", "start": 4.1, "end": 7.9, "lyric": "A cute, cute pet!"}, {"w": "cat", "zh": "猫", "image": "series/sing-with-lulu/06-pets-farm/word-cat.jpg", "start": 7.9, "end": 14.9, "lyric": "Cat, cat, a cute cat,"}, {"w": "farm", "zh": "农场", "image": "series/sing-with-lulu/06-pets-farm/word-farm.jpg", "start": 21.3, "end": 28.6, "lyric": "On the farm, on the farm,"}, {"w": "dog", "zh": "狗", "image": "series/sing-with-lulu/06-pets-farm/word-dog.jpg", "start": 28.6, "end": 35.8, "lyric": "Dog, dog, a cute dog,"}, {"w": "fish", "zh": "鱼", "image": "series/sing-with-lulu/06-pets-farm/word-fish.jpg", "start": 35.8, "end": 42.2, "lyric": "Fish, fish, a cute fish,"}, {"w": "bird", "zh": "鸟", "image": "series/sing-with-lulu/06-pets-farm/word-bird.jpg", "start": 42.2, "end": 49.2, "lyric": "Bird, bird, I see a bird,"}, {"w": "rabbit", "zh": "兔子", "image": "series/sing-with-lulu/06-pets-farm/word-rabbit.jpg", "start": 49.2, "end": 52.7, "lyric": "Rabbit, rabbit, I see a rabbit,"}, {"w": "duck", "zh": "鸭子", "image": "series/sing-with-lulu/06-pets-farm/word-duck.jpg", "start": 52.7, "end": 56.0, "lyric": "Duck, duck, a duck on the farm!"}], "game": false}, {"id": "lulu-07", "series": "sing-with-lulu", "unit": "首", "no": 7, "color": {"en": "My Body", "zh": "我的身体", "hex": "#D93A3A"}, "title": {"en": "My Body", "zh": "我的身体"}, "landscape": true, "duration": 110.6, "video": "", "videoWide": "", "audio": "series/sing-with-lulu/07-my-body/07-my-body.mp3", "cover": "series/sing-with-lulu/07-my-body/cover.jpg", "poster": "series/sing-with-lulu/07-my-body/cover.jpg", "lyrics": [{"start": 2.8, "end": 5.6, "en": "Eye, eye, this is my eye,", "zh": "眼睛，眼睛，这是我的眼睛，"}, {"start": 5.6, "end": 12.3, "en": "I have two eyes, I have two eyes.", "zh": "我有两只眼睛，我有两只眼睛。"}, {"start": 13.1, "end": 16.0, "en": "Ear, ear, this is my ear,", "zh": "耳朵，耳朵，这是我的耳朵，"}, {"start": 16.0, "end": 22.9, "en": "I have two ears, I have two ears.", "zh": "我有两只耳朵，我有两只耳朵。"}, {"start": 22.9, "end": 27.5, "en": "I have, I have, look at me,", "zh": "我有，我有，看看我，"}, {"start": 27.5, "end": 32.3, "en": "I have two eyes, I have two ears.", "zh": "我有两只眼睛，我有两只耳朵。"}, {"start": 32.9, "end": 38.4, "en": "I have two hands, I have two arms,", "zh": "我有两只手，我有两条胳膊，"}, {"start": 38.4, "end": 44.9, "en": "I smile, I listen, I have them all!", "zh": "我会笑，我会听，我全都有！"}, {"start": 46.7, "end": 50.0, "en": "Hand, hand, this is my hand,", "zh": "手，手，这是我的手，"}, {"start": 50.0, "end": 56.5, "en": "I have two hands, I have two hands.", "zh": "我有两只手，我有两只手。"}, {"start": 56.5, "end": 60.3, "en": "Arm, arm, this is my arm,", "zh": "胳膊，胳膊，这是我的胳膊，"}, {"start": 60.3, "end": 67.6, "en": "I have two arms, I have two arms.", "zh": "我有两条胳膊，我有两条胳膊。"}, {"start": 67.6, "end": 70.5, "en": "Mouth, mouth, this is my mouth,", "zh": "嘴巴，嘴巴，这是我的嘴巴，"}, {"start": 70.5, "end": 75.7, "en": "I have a mouth, I smile, I smile.", "zh": "我有嘴巴，我笑，我笑。"}, {"start": 76.5, "end": 82.2, "en": "Listen, listen, I listen, I listen,", "zh": "听，听，我在听，我在听，"}, {"start": 82.2, "end": 87.8, "en": "I listen with my ear, my ear.", "zh": "我用耳朵听，用耳朵听。"}, {"start": 89.0, "end": 92.5, "en": "I have, I have, look at me,", "zh": "我有，我有，看看我，"}, {"start": 92.5, "end": 97.1, "en": "I have two eyes, I have two ears.", "zh": "我有两只眼睛，我有两只耳朵。"}, {"start": 97.7, "end": 103.3, "en": "I have two hands, I have two arms,", "zh": "我有两只手，我有两条胳膊，"}, {"start": 103.3, "end": 109.4, "en": "I smile, I listen, I have them all!", "zh": "我会笑，我会听，我全都有！"}], "words": [{"en": "eye", "zh": "眼睛", "ipa": "/aɪ/", "start": 2.8, "end": 13.1, "image": "series/sing-with-lulu/07-my-body/word-eye.jpg"}, {"en": "ear", "zh": "耳朵", "ipa": "/ɪə(r)/", "start": 13.1, "end": 22.9, "image": "series/sing-with-lulu/07-my-body/word-ear.jpg"}, {"en": "have", "zh": "有", "ipa": "/hæv/", "start": 22.9, "end": 32.9, "image": "series/sing-with-lulu/07-my-body/word-have.jpg"}, {"en": "hand", "zh": "手", "ipa": "/hænd/", "start": 32.9, "end": 38.4, "image": "series/sing-with-lulu/07-my-body/word-hand.jpg"}, {"en": "listen", "zh": "听", "ipa": "/ˈlɪsn/", "start": 38.4, "end": 44.9, "image": "series/sing-with-lulu/07-my-body/word-listen.jpg"}, {"en": "arm", "zh": "胳膊", "ipa": "/ɑːm/", "start": 56.5, "end": 67.6, "image": "series/sing-with-lulu/07-my-body/word-arm.jpg"}, {"en": "mouth", "zh": "嘴巴", "ipa": "/maʊθ/", "start": 67.6, "end": 70.5, "image": "series/sing-with-lulu/07-my-body/word-mouth.jpg"}, {"en": "smile", "zh": "微笑", "ipa": "/smaɪl/", "start": 70.5, "end": 75.7, "image": "series/sing-with-lulu/07-my-body/word-smile.jpg"}], "spell": [{"w": "eye", "zh": "眼睛", "image": "series/sing-with-lulu/07-my-body/word-eye.jpg", "start": 2.8, "end": 13.1, "lyric": "Eye, eye, this is my eye,"}, {"w": "ear", "zh": "耳朵", "image": "series/sing-with-lulu/07-my-body/word-ear.jpg", "start": 13.1, "end": 22.9, "lyric": "Ear, ear, this is my ear,"}, {"w": "have", "zh": "有", "image": "series/sing-with-lulu/07-my-body/word-have.jpg", "start": 22.9, "end": 32.9, "lyric": "I have, I have, look at me,"}, {"w": "hand", "zh": "手", "image": "series/sing-with-lulu/07-my-body/word-hand.jpg", "start": 32.9, "end": 38.4, "lyric": "I have two hands, I have two arms,"}, {"w": "listen", "zh": "听", "image": "series/sing-with-lulu/07-my-body/word-listen.jpg", "start": 38.4, "end": 44.9, "lyric": "I smile, I listen, I have them all!"}, {"w": "arm", "zh": "胳膊", "image": "series/sing-with-lulu/07-my-body/word-arm.jpg", "start": 56.5, "end": 67.6, "lyric": "Arm, arm, this is my arm,"}, {"w": "mouth", "zh": "嘴巴", "image": "series/sing-with-lulu/07-my-body/word-mouth.jpg", "start": 67.6, "end": 70.5, "lyric": "Mouth, mouth, this is my mouth,"}, {"w": "smile", "zh": "微笑", "image": "series/sing-with-lulu/07-my-body/word-smile.jpg", "start": 70.5, "end": 75.7, "lyric": "I have a mouth, I smile, I smile."}], "game": false}, {"id": "lulu-08", "series": "sing-with-lulu", "unit": "首", "no": 8, "color": {"en": "Fruit and Cake", "zh": "水果和蛋糕", "hex": "#D93A3A"}, "title": {"en": "Fruit and Cake", "zh": "水果和蛋糕"}, "landscape": true, "duration": 78.4, "video": "", "videoWide": "", "audio": "series/sing-with-lulu/08-fruit-cake/08-fruit-cake.mp3", "cover": "series/sing-with-lulu/08-fruit-cake/cover.jpg", "poster": "series/sing-with-lulu/08-fruit-cake/cover.jpg", "lyrics": [{"start": 1.6, "end": 4.9, "en": "Apple, apple, I eat an apple,", "zh": "苹果，苹果，我吃苹果，"}, {"start": 4.9, "end": 8.4, "en": "Eat, eat, I eat an apple.", "zh": "吃，吃，我吃苹果。"}, {"start": 8.5, "end": 11.7, "en": "Banana, banana, I eat a banana,", "zh": "香蕉，香蕉，我吃香蕉，"}, {"start": 12.2, "end": 15.3, "en": "Eat, eat, I eat a banana.", "zh": "吃，吃，我吃香蕉。"}, {"start": 15.6, "end": 18.7, "en": "I like, I like, I like them all,", "zh": "我喜欢，我喜欢，我全都喜欢，"}, {"start": 19.1, "end": 22.1, "en": "I like to eat, I like to eat!", "zh": "我喜欢吃，我喜欢吃！"}, {"start": 22.1, "end": 25.5, "en": "Give me some, give me some,", "zh": "给我一些，给我一些，"}, {"start": 25.5, "end": 28.8, "en": "Share, share, share with me!", "zh": "分享，分享，和我分享！"}, {"start": 28.8, "end": 32.3, "en": "Grapes, grapes, I eat some grapes,", "zh": "葡萄，葡萄，我吃一些葡萄，"}, {"start": 32.3, "end": 36.0, "en": "Eat, eat, I eat some grapes.", "zh": "吃，吃，我吃一些葡萄。"}, {"start": 36.0, "end": 39.6, "en": "Cake, cake, I eat some cake,", "zh": "蛋糕，蛋糕，我吃一些蛋糕，"}, {"start": 39.6, "end": 42.7, "en": "Eat, eat, I eat some cake.", "zh": "吃，吃，我吃一些蛋糕。"}, {"start": 42.7, "end": 46.2, "en": "Give me an apple, give me some cake,", "zh": "给我一个苹果，给我一些蛋糕，"}, {"start": 46.2, "end": 48.3, "en": "Give, give, give me some.", "zh": "给，给，给我一些。"}, {"start": 49.6, "end": 53.0, "en": "Share the banana, share the grapes,", "zh": "分享香蕉，分享葡萄，"}, {"start": 53.0, "end": 56.5, "en": "Share, share, I can share.", "zh": "分享，分享，我会分享。"}, {"start": 56.5, "end": 60.1, "en": "I like, I like, I like them all,", "zh": "我喜欢，我喜欢，我全都喜欢，"}, {"start": 60.1, "end": 63.6, "en": "I like to eat, I like to eat!", "zh": "我喜欢吃，我喜欢吃！"}, {"start": 63.6, "end": 66.7, "en": "Give me some, give me some,", "zh": "给我一些，给我一些，"}, {"start": 67.3, "end": 70.3, "en": "Share, share, share with me!", "zh": "分享，分享，和我分享！"}], "words": [{"en": "apple", "zh": "苹果", "ipa": "/ˈæpl/", "start": 1.6, "end": 4.9, "image": "series/sing-with-lulu/08-fruit-cake/word-apple.jpg"}, {"en": "eat", "zh": "吃", "ipa": "/iːt/", "start": 4.9, "end": 8.5, "image": "series/sing-with-lulu/08-fruit-cake/word-eat.jpg"}, {"en": "banana", "zh": "香蕉", "ipa": "/bəˈnɑːnə/", "start": 8.5, "end": 15.6, "image": "series/sing-with-lulu/08-fruit-cake/word-banana.jpg"}, {"en": "like", "zh": "喜欢", "ipa": "/laɪk/", "start": 15.6, "end": 22.1, "image": "series/sing-with-lulu/08-fruit-cake/word-like.jpg"}, {"en": "give", "zh": "给", "ipa": "/ɡɪv/", "start": 22.1, "end": 25.5, "image": "series/sing-with-lulu/08-fruit-cake/word-give.jpg"}, {"en": "share", "zh": "分享", "ipa": "/ʃeə(r)/", "start": 25.5, "end": 28.8, "image": "series/sing-with-lulu/08-fruit-cake/word-share.jpg"}, {"en": "grape", "zh": "葡萄", "ipa": "/ɡreɪp/", "start": 28.8, "end": 36.0, "image": "series/sing-with-lulu/08-fruit-cake/word-grape.jpg"}, {"en": "cake", "zh": "蛋糕", "ipa": "/keɪk/", "start": 36.0, "end": 42.7, "image": "series/sing-with-lulu/08-fruit-cake/word-cake.jpg"}, {"en": "some", "zh": "一些", "ipa": "/sʌm/", "start": 42.7, "end": 48.3, "image": "series/sing-with-lulu/08-fruit-cake/word-some.jpg"}], "spell": [{"w": "apple", "zh": "苹果", "image": "series/sing-with-lulu/08-fruit-cake/word-apple.jpg", "start": 1.6, "end": 4.9, "lyric": "Apple, apple, I eat an apple,"}, {"w": "eat", "zh": "吃", "image": "series/sing-with-lulu/08-fruit-cake/word-eat.jpg", "start": 4.9, "end": 8.5, "lyric": "Eat, eat, I eat an apple."}, {"w": "banana", "zh": "香蕉", "image": "series/sing-with-lulu/08-fruit-cake/word-banana.jpg", "start": 8.5, "end": 15.6, "lyric": "Banana, banana, I eat a banana,"}, {"w": "like", "zh": "喜欢", "image": "series/sing-with-lulu/08-fruit-cake/word-like.jpg", "start": 15.6, "end": 22.1, "lyric": "I like, I like, I like them all,"}, {"w": "give", "zh": "给", "image": "series/sing-with-lulu/08-fruit-cake/word-give.jpg", "start": 22.1, "end": 25.5, "lyric": "Give me some, give me some,"}, {"w": "share", "zh": "分享", "image": "series/sing-with-lulu/08-fruit-cake/word-share.jpg", "start": 25.5, "end": 28.8, "lyric": "Share, share, share with me!"}, {"w": "grape", "zh": "葡萄", "image": "series/sing-with-lulu/08-fruit-cake/word-grape.jpg", "start": 28.8, "end": 36.0, "lyric": "Grapes, grapes, I eat some grapes,"}, {"w": "cake", "zh": "蛋糕", "image": "series/sing-with-lulu/08-fruit-cake/word-cake.jpg", "start": 36.0, "end": 42.7, "lyric": "Cake, cake, I eat some cake,"}, {"w": "some", "zh": "一些", "image": "series/sing-with-lulu/08-fruit-cake/word-some.jpg", "start": 42.7, "end": 48.3, "lyric": "Give me an apple, give me some cake,"}], "game": false}, {"id": "lulu-09", "series": "sing-with-lulu", "unit": "首", "no": 9, "color": {"en": "In the Garden", "zh": "花园和大海", "hex": "#D93A3A"}, "title": {"en": "In the Garden", "zh": "花园和大海"}, "landscape": true, "duration": 96.0, "video": "", "videoWide": "", "audio": "series/sing-with-lulu/09-in-the-garden/09-in-the-garden.mp3", "cover": "series/sing-with-lulu/09-in-the-garden/cover.jpg", "poster": "series/sing-with-lulu/09-in-the-garden/cover.jpg", "lyrics": [{"start": 0.0, "end": 5.5, "en": "In the garden, in the garden,", "zh": "在花园里，在花园里，"}, {"start": 5.6, "end": 10.2, "en": "Flower, flower, I see a flower.", "zh": "花，花，我看见一朵花。"}, {"start": 10.8, "end": 14.9, "en": "Grass, grass, I see the grass,", "zh": "草，草，我看见草，"}, {"start": 15.3, "end": 19.5, "en": "A flower in the garden grass.", "zh": "花园草地上有一朵花。"}, {"start": 20.5, "end": 24.4, "en": "Sun and tree, sun and tree,", "zh": "太阳和树，太阳和树，"}, {"start": 24.9, "end": 29.1, "en": "I see the sun, I see a tree!", "zh": "我看见太阳，我看见一棵树！"}, {"start": 29.1, "end": 34.2, "en": "Water, water, I see water,", "zh": "水，水，我看见水，"}, {"start": 34.2, "end": 39.1, "en": "Sun and tree and water!", "zh": "太阳、树和水！"}, {"start": 39.1, "end": 43.4, "en": "Plant, plant, I see a plant,", "zh": "植物，植物，我看见一棵植物，"}, {"start": 43.4, "end": 48.4, "en": "A plant, a plant, in the garden.", "zh": "一棵植物，一棵植物，在花园里。"}, {"start": 48.4, "end": 52.6, "en": "Tree, tree, under the tree,", "zh": "树，树，在树下，"}, {"start": 52.6, "end": 57.6, "en": "The plant and the tree in the garden.", "zh": "植物和树都在花园里。"}, {"start": 57.6, "end": 62.1, "en": "Sea, sea, I see the sea,", "zh": "大海，大海，我看见大海，"}, {"start": 62.2, "end": 67.0, "en": "The sea, the sea, I like the sea.", "zh": "大海，大海，我喜欢大海。"}, {"start": 67.6, "end": 71.5, "en": "Air, air, I like the air,", "zh": "空气，空气，我喜欢空气，"}, {"start": 71.7, "end": 76.0, "en": "The air, the air, by the sea!", "zh": "空气，空气，在海边！"}, {"start": 76.6, "end": 80.6, "en": "Sun and tree, sun and tree,", "zh": "太阳和树，太阳和树，"}, {"start": 81.3, "end": 85.2, "en": "I see the sun, I see a tree!", "zh": "我看见太阳，我看见一棵树！"}, {"start": 85.2, "end": 90.2, "en": "Water, water, I see water,", "zh": "水，水，我看见水，"}, {"start": 90.2, "end": 94.8, "en": "Sun and tree and water!", "zh": "太阳、树和水！"}], "words": [{"en": "garden", "zh": "花园", "ipa": "/ˈɡɑːdn/", "start": 0.0, "end": 5.6, "image": "series/sing-with-lulu/09-in-the-garden/word-garden.jpg"}, {"en": "flower", "zh": "花", "ipa": "/ˈflaʊə(r)/", "start": 5.6, "end": 10.8, "image": "series/sing-with-lulu/09-in-the-garden/word-flower.jpg"}, {"en": "grass", "zh": "草", "ipa": "/ɡrɑːs/", "start": 10.8, "end": 20.5, "image": "series/sing-with-lulu/09-in-the-garden/word-grass.jpg"}, {"en": "tree", "zh": "树", "ipa": "/triː/", "start": 20.5, "end": 29.1, "image": "series/sing-with-lulu/09-in-the-garden/word-tree.jpg"}, {"en": "water", "zh": "水", "ipa": "/ˈwɔːtə(r)/", "start": 29.1, "end": 39.1, "image": "series/sing-with-lulu/09-in-the-garden/word-water.jpg"}, {"en": "plant", "zh": "植物", "ipa": "/plɑːnt/", "start": 39.1, "end": 48.4, "image": "series/sing-with-lulu/09-in-the-garden/word-plant.jpg"}, {"en": "sea", "zh": "大海", "ipa": "/siː/", "start": 57.6, "end": 67.6, "image": "series/sing-with-lulu/09-in-the-garden/word-sea.jpg"}, {"en": "air", "zh": "空气", "ipa": "/eə(r)/", "start": 67.6, "end": 76.6, "image": "series/sing-with-lulu/09-in-the-garden/word-air.jpg"}, {"en": "sun", "zh": "太阳", "ipa": "/sʌn/", "start": 76.6, "end": 85.2, "image": "series/sing-with-lulu/09-in-the-garden/word-sun.jpg"}], "spell": [{"w": "garden", "zh": "花园", "image": "series/sing-with-lulu/09-in-the-garden/word-garden.jpg", "start": 0.0, "end": 5.6, "lyric": "In the garden, in the garden,"}, {"w": "flower", "zh": "花", "image": "series/sing-with-lulu/09-in-the-garden/word-flower.jpg", "start": 5.6, "end": 10.8, "lyric": "Flower, flower, I see a flower."}, {"w": "grass", "zh": "草", "image": "series/sing-with-lulu/09-in-the-garden/word-grass.jpg", "start": 10.8, "end": 20.5, "lyric": "Grass, grass, I see the grass,"}, {"w": "tree", "zh": "树", "image": "series/sing-with-lulu/09-in-the-garden/word-tree.jpg", "start": 20.5, "end": 29.1, "lyric": "Sun and tree, sun and tree,"}, {"w": "water", "zh": "水", "image": "series/sing-with-lulu/09-in-the-garden/word-water.jpg", "start": 29.1, "end": 39.1, "lyric": "Water, water, I see water,"}, {"w": "plant", "zh": "植物", "image": "series/sing-with-lulu/09-in-the-garden/word-plant.jpg", "start": 39.1, "end": 48.4, "lyric": "Plant, plant, I see a plant,"}, {"w": "sea", "zh": "大海", "image": "series/sing-with-lulu/09-in-the-garden/word-sea.jpg", "start": 57.6, "end": 67.6, "lyric": "Sea, sea, I see the sea,"}, {"w": "air", "zh": "空气", "image": "series/sing-with-lulu/09-in-the-garden/word-air.jpg", "start": 67.6, "end": 76.6, "lyric": "Air, air, I like the air,"}, {"w": "sun", "zh": "太阳", "image": "series/sing-with-lulu/09-in-the-garden/word-sun.jpg", "start": 76.6, "end": 85.2, "lyric": "Sun and tree, sun and tree,"}], "game": false}, {"id": "lulu-10", "series": "sing-with-lulu", "unit": "首", "no": 10, "color": {"en": "School and Friends", "zh": "学校和朋友", "hex": "#D93A3A"}, "title": {"en": "School and Friends", "zh": "学校和朋友"}, "landscape": true, "duration": 74.4, "video": "", "videoWide": "", "audio": "series/sing-with-lulu/10-school-friends/10-school-friends.mp3", "cover": "series/sing-with-lulu/10-school-friends/cover.jpg", "poster": "series/sing-with-lulu/10-school-friends/cover.jpg", "lyrics": [{"start": 1.5, "end": 6.1, "en": "I go to school, I go to school,", "zh": "我去上学，我去上学，"}, {"start": 6.4, "end": 9.4, "en": "Go, go, I go to school.", "zh": "去，去，我去上学。"}, {"start": 9.9, "end": 12.8, "en": "A new school, a new school,", "zh": "新学校，新学校，"}, {"start": 13.0, "end": 16.4, "en": "I go to my new school.", "zh": "我去我的新学校。"}, {"start": 16.4, "end": 20.0, "en": "You are my friend, my good friend,", "zh": "你是我的朋友，我的好朋友，"}, {"start": 20.0, "end": 22.8, "en": "A good, good, good friend!", "zh": "好，好，好朋友！"}, {"start": 22.8, "end": 27.3, "en": "Say my name, say my name,", "zh": "叫我的名字，叫我的名字，"}, {"start": 27.3, "end": 30.1, "en": "Say, say, say my name!", "zh": "说，说，说出我的名字！"}, {"start": 30.1, "end": 34.4, "en": "Good morning, Miss, good morning, Miss,", "zh": "老师早上好，老师早上好，"}, {"start": 34.4, "end": 37.6, "en": "Miss, Miss, good morning, Miss.", "zh": "老师，老师，早上好。"}, {"start": 37.6, "end": 41.5, "en": "My name, my name, this is my name,", "zh": "我的名字，我的名字，这是我的名字，"}, {"start": 41.5, "end": 45.1, "en": "Miss, Miss, this is my name.", "zh": "老师，老师，这是我的名字。"}, {"start": 45.1, "end": 48.6, "en": "Help, help, I can help,", "zh": "帮助，帮助，我会帮忙，"}, {"start": 48.6, "end": 51.8, "en": "Help my friend, help my friend.", "zh": "帮我的朋友，帮我的朋友。"}, {"start": 51.8, "end": 55.3, "en": "Be nice, be nice, a nice friend,", "zh": "友好，友好，做个友好的朋友，"}, {"start": 55.3, "end": 59.1, "en": "Nice, nice, be nice to me.", "zh": "友好，友好，对我友好。"}, {"start": 59.1, "end": 62.5, "en": "You are my friend, my good friend,", "zh": "你是我的朋友，我的好朋友，"}, {"start": 62.5, "end": 65.9, "en": "A good, good friend at school!", "zh": "学校里的好，好朋友！"}, {"start": 65.9, "end": 69.5, "en": "Say my name, say my name,", "zh": "叫我的名字，叫我的名字，"}, {"start": 69.6, "end": 73.1, "en": "Go to school, go to school!", "zh": "去上学，去上学！"}], "words": [{"en": "go", "zh": "去", "ipa": "/ɡəʊ/", "start": 1.5, "end": 9.9, "image": "series/sing-with-lulu/10-school-friends/word-go.jpg"}, {"en": "new", "zh": "新的", "ipa": "/njuː/", "start": 9.9, "end": 16.4, "image": "series/sing-with-lulu/10-school-friends/word-new.jpg"}, {"en": "friend", "zh": "朋友", "ipa": "/frend/", "start": 16.4, "end": 20.0, "image": "series/sing-with-lulu/10-school-friends/word-friend.jpg"}, {"en": "good", "zh": "好的", "ipa": "/ɡʊd/", "start": 20.0, "end": 22.8, "image": "series/sing-with-lulu/10-school-friends/word-good.jpg"}, {"en": "say", "zh": "说", "ipa": "/seɪ/", "start": 22.8, "end": 27.3, "image": "series/sing-with-lulu/10-school-friends/word-say.jpg"}, {"en": "name", "zh": "名字", "ipa": "/neɪm/", "start": 27.3, "end": 30.1, "image": "series/sing-with-lulu/10-school-friends/word-name.jpg"}, {"en": "Miss", "zh": "老师（女士）", "ipa": "/mɪs/", "start": 30.1, "end": 37.6, "image": "series/sing-with-lulu/10-school-friends/word-miss.jpg"}, {"en": "help", "zh": "帮助", "ipa": "/help/", "start": 45.1, "end": 51.8, "image": "series/sing-with-lulu/10-school-friends/word-help.jpg"}, {"en": "nice", "zh": "友好的", "ipa": "/naɪs/", "start": 51.8, "end": 59.1, "image": "series/sing-with-lulu/10-school-friends/word-nice.jpg"}, {"en": "school", "zh": "学校", "ipa": "/skuːl/", "start": 62.5, "end": 65.9, "image": "series/sing-with-lulu/10-school-friends/word-school.jpg"}], "spell": [{"w": "go", "zh": "去", "image": "series/sing-with-lulu/10-school-friends/word-go.jpg", "start": 1.5, "end": 9.9, "lyric": "I go to school, I go to school,"}, {"w": "new", "zh": "新的", "image": "series/sing-with-lulu/10-school-friends/word-new.jpg", "start": 9.9, "end": 16.4, "lyric": "A new school, a new school,"}, {"w": "friend", "zh": "朋友", "image": "series/sing-with-lulu/10-school-friends/word-friend.jpg", "start": 16.4, "end": 20.0, "lyric": "You are my friend, my good friend,"}, {"w": "good", "zh": "好的", "image": "series/sing-with-lulu/10-school-friends/word-good.jpg", "start": 20.0, "end": 22.8, "lyric": "A good, good, good friend!"}, {"w": "say", "zh": "说", "image": "series/sing-with-lulu/10-school-friends/word-say.jpg", "start": 22.8, "end": 27.3, "lyric": "Say my name, say my name,"}, {"w": "name", "zh": "名字", "image": "series/sing-with-lulu/10-school-friends/word-name.jpg", "start": 27.3, "end": 30.1, "lyric": "Say, say, say my name!"}, {"w": "Miss", "zh": "老师（女士）", "image": "series/sing-with-lulu/10-school-friends/word-miss.jpg", "start": 30.1, "end": 37.6, "lyric": "Good morning, Miss, good morning, Miss,"}, {"w": "help", "zh": "帮助", "image": "series/sing-with-lulu/10-school-friends/word-help.jpg", "start": 45.1, "end": 51.8, "lyric": "Help, help, I can help,"}, {"w": "nice", "zh": "友好的", "image": "series/sing-with-lulu/10-school-friends/word-nice.jpg", "start": 51.8, "end": 59.1, "lyric": "Be nice, be nice, a nice friend,"}, {"w": "school", "zh": "学校", "image": "series/sing-with-lulu/10-school-friends/word-school.jpg", "start": 62.5, "end": 65.9, "lyric": "A good, good friend at school!"}], "game": false}, {"id": "lulu-11", "series": "sing-with-lulu", "unit": "首", "no": 11, "color": {"en": "I Can Do It", "zh": "我能行", "hex": "#D93A3A"}, "title": {"en": "I Can Do It", "zh": "我能行"}, "landscape": true, "duration": 73.4, "video": "", "videoWide": "", "audio": "series/sing-with-lulu/11-i-can-do-it/11-i-can-do-it.mp3", "cover": "series/sing-with-lulu/11-i-can-do-it/cover.jpg", "poster": "series/sing-with-lulu/11-i-can-do-it/cover.jpg", "lyrics": [{"start": 2.4, "end": 4.4, "en": "I can, I can, I can draw,", "zh": "我能，我能，我会画，"}, {"start": 4.6, "end": 8.0, "en": "Draw, draw, I can draw.", "zh": "画，画，我会画。"}, {"start": 8.2, "end": 11.4, "en": "I can, I can, I can cut,", "zh": "我能，我能，我会剪，"}, {"start": 12.1, "end": 15.1, "en": "Cut, cut, I can cut.", "zh": "剪，剪，我会剪。"}, {"start": 15.9, "end": 17.8, "en": "I can make it big or small,", "zh": "我能把它做大或做小，"}, {"start": 18.7, "end": 21.4, "en": "Big, big, or small, small!", "zh": "大，大，或者小，小！"}, {"start": 22.6, "end": 25.0, "en": "I can make it tall, tall, tall,", "zh": "我能把它做得高高高，"}, {"start": 25.0, "end": 28.8, "en": "I can run fast, fast, fast!", "zh": "我能跑得快快快！"}, {"start": 29.8, "end": 36.9, "en": "I can make, I can make,", "zh": "我会做，我会做，"}, {"start": 37.0, "end": 37.9, "en": "Make, make, I can make.", "zh": "做，做，我会做。"}, {"start": 37.9, "end": 40.4, "en": "I need, I need, I need to make,", "zh": "我需要，我需要，我需要做，"}, {"start": 40.4, "end": 44.0, "en": "Need, need, I need to make.", "zh": "需要，需要，我需要做。"}, {"start": 44.2, "end": 47.4, "en": "Draw a big tree, cut a small one,", "zh": "画一棵大树，剪一棵小树，"}, {"start": 47.7, "end": 50.4, "en": "Make a tall one, then run fast!", "zh": "做一个高的，再快快跑！"}, {"start": 50.4, "end": 54.1, "en": "I can draw, I can cut,", "zh": "我会画，我会剪，"}, {"start": 54.4, "end": 58.2, "en": "I can make what I need!", "zh": "我能做出我需要的！"}, {"start": 58.2, "end": 60.9, "en": "I can make it big or small,", "zh": "我能把它做大或做小，"}, {"start": 61.8, "end": 64.5, "en": "Big, big, or small, small!", "zh": "大，大，或者小，小！"}, {"start": 66.5, "end": 68.4, "en": "I can make it tall, tall, tall,", "zh": "我能把它做得高高高，"}, {"start": 68.9, "end": 71.9, "en": "I can run fast, fast, fast!", "zh": "我能跑得快快快！"}], "words": [{"en": "draw", "zh": "画", "ipa": "/drɔː/", "start": 2.4, "end": 8.2, "image": "series/sing-with-lulu/11-i-can-do-it/word-draw.jpg"}, {"en": "cut", "zh": "剪／切", "ipa": "/kʌt/", "start": 8.2, "end": 15.9, "image": "series/sing-with-lulu/11-i-can-do-it/word-cut.jpg"}, {"en": "make", "zh": "做", "ipa": "/meɪk/", "start": 15.9, "end": 18.7, "image": "series/sing-with-lulu/11-i-can-do-it/word-make.jpg"}, {"en": "big", "zh": "大的", "ipa": "/bɪɡ/", "start": 18.7, "end": 20.3, "image": "series/sing-with-lulu/11-i-can-do-it/word-big.jpg"}, {"en": "small", "zh": "小的", "ipa": "/smɔːl/", "start": 20.3, "end": 22.6, "image": "series/sing-with-lulu/11-i-can-do-it/word-small.jpg"}, {"en": "tall", "zh": "高的", "ipa": "/tɔːl/", "start": 22.6, "end": 29.8, "image": "series/sing-with-lulu/11-i-can-do-it/word-tall.jpg"}, {"en": "can", "zh": "能", "ipa": "/kæn/", "start": 29.8, "end": 37.9, "image": "series/sing-with-lulu/11-i-can-do-it/word-can.jpg"}, {"en": "need", "zh": "需要", "ipa": "/niːd/", "start": 37.9, "end": 44.0, "image": "series/sing-with-lulu/11-i-can-do-it/word-need.jpg"}, {"en": "fast", "zh": "快的", "ipa": "/fɑːst/", "start": 47.7, "end": 50.4, "image": "series/sing-with-lulu/11-i-can-do-it/word-fast.jpg"}], "spell": [{"w": "draw", "zh": "画", "image": "series/sing-with-lulu/11-i-can-do-it/word-draw.jpg", "start": 2.4, "end": 8.2, "lyric": "I can, I can, I can draw,"}, {"w": "cut", "zh": "剪／切", "image": "series/sing-with-lulu/11-i-can-do-it/word-cut.jpg", "start": 8.2, "end": 15.9, "lyric": "I can, I can, I can cut,"}, {"w": "make", "zh": "做", "image": "series/sing-with-lulu/11-i-can-do-it/word-make.jpg", "start": 15.9, "end": 18.7, "lyric": "I can make it big or small,"}, {"w": "big", "zh": "大的", "image": "series/sing-with-lulu/11-i-can-do-it/word-big.jpg", "start": 18.7, "end": 20.3, "lyric": "Big, big, or small, small!"}, {"w": "small", "zh": "小的", "image": "series/sing-with-lulu/11-i-can-do-it/word-small.jpg", "start": 20.3, "end": 22.6, "lyric": ""}, {"w": "tall", "zh": "高的", "image": "series/sing-with-lulu/11-i-can-do-it/word-tall.jpg", "start": 22.6, "end": 29.8, "lyric": "I can make it tall, tall, tall,"}, {"w": "can", "zh": "能", "image": "series/sing-with-lulu/11-i-can-do-it/word-can.jpg", "start": 29.8, "end": 37.9, "lyric": "I can make, I can make,"}, {"w": "need", "zh": "需要", "image": "series/sing-with-lulu/11-i-can-do-it/word-need.jpg", "start": 37.9, "end": 44.0, "lyric": "I need, I need, I need to make,"}, {"w": "fast", "zh": "快的", "image": "series/sing-with-lulu/11-i-can-do-it/word-fast.jpg", "start": 47.7, "end": 50.4, "lyric": "Make a tall one, then run fast!"}], "game": false}]};
};