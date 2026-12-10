/*

ACHIEVEMENTS

LEVEL SYSTEM

Seasons are special events !?

prestige

I have a suggestion how about having the seasons a little longer. Winter will be a killer at the start but you could add a greenhouse upgrade later in the game. Which allows you to grow in winter faster. This could lead to other unlocks similar. Maybe having certains things only grow in certain areas. Allows the user to feel like you're actually building a farm in the game instead of just getting slightly bigger area to grow. Animals could be Added which generate something all year round but need to be collected now and again. Workers could be added to do certain tasks such as speed processes up or increase profit.

I feel like every 3 minutes would be better, and transitions between them would also be a great future idea so they don't change instantly, but slowly change.
Possibly adding months. Ex. Jan. 0.25x, Feb, 0.33x, March 0.66x, April 1x, May 1.33x, June 1.5x, July 2x, August 2x, September 1.5x, October 1x, November, 0.66x, December 0.33x
Each month takes 1 minute to change.


Eh, I don't know if I like that idea. I feel like then it will end up being wayyy too much management.
Also some more feedback, it gets really repetitive really quick smashing all the buttons back and forth. I feel like every plant should take longer to grow in general, but give more profit, just so you don't have to break your wrist flicking around trying to plant everything fast until you get to $1 million for the fill all.
And I also feel like you can get new plants way too fast. Herbs costed $50 I think to buy and then grass only costed $150 so there's not much of a gap between plants. I feel like there should be a 5x-10x gap between each plants, so grass should cost $250-$500, then the next should cost $2,500-$5,000, etc.

making the boxes wrap every 25 is a little hacky. just make a div in the space before the upgrades tab and make the boxes wrap within that div. playing in the smaller box made my more boxes upgrades go under the upgrades tab.

Unlocked plants gets repurchaseable after refreshing and loading.

Could you make it support touch events, so I can just slide my finger over the squares to plant?
Cool game btw! nice job for a beginner

The game doesn't save. I lost all my progress twice now :o (sometimes it saves half the game, like the slots and stuff but not what you purchased, like my fill all button is gone now)
Fill All did let me choose what to fill the slots with to begin with, but now it just fills it with the most expensive thing to spend all money :o why can't I choose anymore?
Really buggy

Gave it a go. Am giving it another go.
Once I unlocked corn and was planting that, I couldn't change to anything else that I'd unlocked, up or down the chain.
Reloaded the page to see if that might help to find my save hadn't. It's fine, I'm going through it again :)

(income - cost) / growth_speed
If you fix the "profit is actually income" bug then you can just go "profit / growth_speed".
I thought to inject the formula myself, but couldn't be arsed converting "thousands" to "* 1000" so I used the excel to find out when to upgrade to the next plant.
Could you add an option to use normal number "11170000" instead of "11.17 million"? Also, if you add more plants a scientific numbers might be helpful too.

Jasmine costs £NaN
Now the plants gets loaded properly when loading (don't have to rebuy them), but "Fill all" seems to have the same problem now.

Is there anything after cabbage? I got 100m and the only thing I could buy was faster growing.
The game stops doing anything when you don't have it open in a browser window. It would be much better as an idle game if it continued to run.
There doesn't seem to be much point in efficiency upgrades after you graduate to the next big thing. Maybe consider having higher-up efficiency upgrades give bonuses of a cost and effectiveness to make each plant relevant again later.
If cabbages are the last, I want more plants. :)

Nice job. Issue I found though, grow progress stops if the window isn't the active window, but time continues passing.
So I plant corn right when Summer starts, switch to another tab, and come back to 20% finished corn in Winter.

I completely agree with /u/Val3ry. I have all the plants unlocked, and Jasmine grows in the winter.
I wanted to plant all cabbages because it was spring time though, but selecting cabbages and hitting "Fill-all" gave me all Jasmine plants.
Edit: Also I think having a "Net gain" metric is more valuable to the player than a profit metric. I don't care what the sale value is if I spent money on planting it. I care about how much money I'll gain after 20 seconds of growing the plant

As for farmers in the future, you could make it so you specify a thing to plant during each season, and the farmers automatically do it. You could either do each farmer planting a seed on a box every 5 seconds or so, or you upgrade one farmer to plant a seed on a box once every so often and you eventually increase his planting rate.

Alright, since every plant now has a season it's best in I don't think you should call it idle. If we need to try to manage it to keep it moving, more so with this added, then it is not idle. before it looked like it could become idle, but with seasons put in it doesn't appear so.
Also it doesn't seem to stop it compeltely, but I can't tell how much it slows it down. Jasmine says 100 seconds grow time at my speed, but even in Winter it doesn't go 1% per second which I expected. It seems to take 3 second per percent. Is the 1/3 time in Winter still active?
Also add a bar countdown so we can tell when the season's going to change. no point trying to plant something because it's the season only to have season change on you two seconds later.
EDIT: Also let us chose which crops we plant with fill all instead of automatically going to the last one

Could you add a counter that says how many slots we have? So we don't have to count how much money we need for a full harvest and we can just throw the number into a calculator?

Love this game, maybe just hapy the upgrade efficiency show for the plant you have selected? These take up so much space. Love it otherwise!

*/

var i = 0;

for (i = 0; i < 1; i++){
  var element = '<div class=tile id=cell'+i+' onclick=plant(this);></div>';
  $('#map').append(element);
}

var keys = [];

$(document).keydown(function(e) {
  keys[e.keyCode] = true;
});

$(document).keyup(function(e) {
  delete keys[e.keyCode];
});

var FPS = 30;

var money = 0;

var moreSpacePrice = 0.1;
var growthSpeedPrice = 1;

var currentSeason = 0;
var seasons = ["Spring","Summer","Autumn","Winter"];

var growthSpeed = 1;

var holdingMouse = false;
var autoFarm = false;
var autoFarmCrop = null;
var autoFarmSeason = -1;
var autoFarmSignature = "";

var xp = 0;
var xpN = 1;
var level = 1;

$(document).mousedown(function(){
  holdingMouse = true;
})
$(document).mouseup(function(){
  holdingMouse = false;
})


var wheat = {
  timeToGrow: 2,
  profit: 0.01,
  cost: 0,
  unlocked: true,
  efficiency: 1,
  effPrice: 0.02,
  efficiencyMax: 10,
  unlockPrice: 0,
  growsIn: "summer",
}
var flower = {
  timeToGrow: 10,
  profit: 1.05,
  cost: 1,
  unlocked: false,
  efficiency: 1,
  effPrice: 3,
  efficiencyMax: 10,
  unlockPrice: 5,
  growsIn: "spring",
}
var herb = {
  timeToGrow: 20,
  profit: 26.25,
  cost: 25,
  unlocked: false,
  efficiency: 1,
  effPrice: 30,
  efficiencyMax: 10,
  unlockPrice: 40,
  growsIn: "summer",
}
var grass = {
  timeToGrow: 40,
  profit: 120*1.05,
  cost: 120,
  unlocked: false,
  efficiency: 1,
  effPrice: 130,
  efficiencyMax: 10,
  unlockPrice: 150,
  growsIn: "summer",
}
var sunflower = {
  timeToGrow: 70,
  profit: 480*1.05,
  cost: 480,
  unlocked: false,
  efficiency: 1,
  effPrice: 500,
  efficiencyMax: 10,
  unlockPrice: 550,
  growsIn: "summer",
}

var algae = {
  timeToGrow: 120,
  profit: 2000*1.05,
  cost: 2000,
  unlocked: false,
  efficiency: 1,
  effPrice: 2050,
  efficiencyMax: 25,
  unlockPrice: 2500,
  growsIn: "autumn",
}

var corn = {
  timeToGrow: 200,
  profit: 8000*1.05,
  cost: 8000,
  unlocked: false,
  efficiency: 1,
  effPrice: 8200,
  efficiencyMax: 25,
  unlockPrice: 10000,
  growsIn: "summer",
}

var cabbage = {
  timeToGrow: 300,
  profit: 32000*1.05,
  cost: 32000,
  unlocked: false,
  efficiency: 1,
  effPrice: 33000,
  efficiencyMax: 25,
  unlockPrice: 40000,
  growsIn: "spring",
}

var jasmine = {
  timeToGrow: 500,
  profit: 128000*1.05,
  cost: 128000,
  unlocked: false,
  efficiency: 1,
  effPrice: 130000,
  efficiencyMax: 25,
  unlockPrice: 145000,
  growsIn: "winter",
}

var plants = ["wheat","flower","herb","grass","sunflower","algae","corn","cabbage","jasmine"];

var drugData = [
  { name: "mushrooms", cost: 500000, time: 600, growsIn: "autumn" },
  { name: "weed", cost: 2500000, time: 650, growsIn: "summer" },
  { name: "hash", cost: 12500000, time: 700, growsIn: "autumn" },
  { name: "speed", cost: 62500000, time: 750, growsIn: "spring" },
  { name: "ketamine", cost: 312500000, time: 800, growsIn: "winter" },
  { name: "mdma", cost: 1562500000, time: 850, growsIn: "summer" },
  { name: "lsd", cost: 7812500000, time: 900, growsIn: "spring" },
  { name: "crack", cost: 39062500000, time: 950, growsIn: "winter" },
  { name: "cocaine", cost: 195312500000, time: 1000, growsIn: "summer" },
  { name: "meth", cost: 976562500000, time: 1050, growsIn: "autumn" },
  { name: "opium", cost: 4882812500000, time: 1100, growsIn: "spring" },
  { name: "heroin", cost: 24414062500000, time: 1150, growsIn: "winter" },
  { name: "fentanyl", cost: 122070312500000, time: 1200, growsIn: "summer" }
];

for (var d = 0; d < drugData.length; d++){
  var dd = drugData[d];
  window[dd.name] = {
    timeToGrow: dd.time,
    profit: dd.cost * 1.05,
    cost: dd.cost,
    unlocked: false,
    efficiency: 1,
    effPrice: dd.cost * 1.02,
    efficiencyMax: 25,
    unlockPrice: dd.cost * 1.1,
    growsIn: dd.growsIn,
  };
  plants.push(dd.name);
}

for (var i = 1; i <= 60; i++){
  if (i == 60){
    $('#fpsOption').append("<option value="+i+" selected>"+i+" FPS</option>");
    break;
  }
  $('#fpsOption').append("<option value="+i+">"+i+" FPS</option>");
}

for (var i = 0; i < plants.length; i++){
  var elem1 = '<button id='+plants[i]+'EffBtn onclick=upEff("'+plants[i]+'")>'+plants[i]+' profits</button>';
  var elem2 = '<div class="upbar-container"><div class="upbar" id='+plants[i]+'EffBar></div></div>';
  $('#upgradesTab').append(elem1,elem2);
  var price = window[plants[i]].cost;
  var elem3 = '<option value="'+plants[i]+'" id='+plants[i]+'>'+plants[i]+' £'+price+'</option>';
  $('#plant').append(elem3);
  var elem4 = '<button onclick=unlock("'+plants[i]+'"); id='+plants[i]+'UnlockBtn></button>';
  $('#unlockTab').append(elem4);
}

function plant(obj,type){
  var item = type;
  if (!type) var item = $('#plant').val();
  
  var profit = window[item].profit;
  var timeToGrow = window[item].timeToGrow;
  var efficiency = window[item].efficiency;
  
  if (obj.innerHTML !== "") return;
  var time = $(obj).attr('data-time');
  if (time > 0) return;
  if (money < window[item].cost) return;
  money -= window[item].cost;
  $(obj).attr('data-time',200);
  var id = obj.id;
  var price = window[item].cost;
  add ("<span style='color: red;'>"+"-£"+simplify(price)+"</span>","log",0,100);
  var element = "<div class=plant data-time="+timeToGrow+" data-timeMax="+timeToGrow+" data-profit="+profit+" data-type="+item+" data-efficiency="+efficiency+"></div>";
  $(obj).html(element);
}

function engine(){
  FPS = $('#fps').val();
  $('#season').html(seasons[currentSeason]);
  $('#money').html("Money: £"+simplify(money));
  $('#moreSpaceBtn').html("+1 plot ("+$('.tile').length+")<br>£"+simplify(moreSpacePrice));
  $('#growthSpeedBtn').html("Faster growth<br>£"+simplify(growthSpeedPrice));
  // spring
  if (currentSeason == 0){
    Math.random() < 0.5 ? add("|","log",0,$(window).width() - 100,true) : add(".","log",0,$(window).width() - 100,true);
  }
  // winter
  if (currentSeason == 3){
    if (Math.random() < 1){
      add("❄","log",0,$(window).width() - 100,true)
    }
  }
  
  $('#moreSpaceBtn').css({
    backgroundColor: "grey",
  })
  if (money >= moreSpacePrice){
    $("#moreSpaceBtn").css({
      backgroundColor: "#4CAF50",
    })
  }
  
  $('#growthSpeedBtn').css({
    backgroundColor: "grey",
  })
  if (money >= growthSpeedPrice){
    $("#growthSpeedBtn").css({
      backgroundColor: "#4CAF50",
    })
  }
  
  var length = $('.tile').length;
  
  var mps = 0;
  
  var thisSeason = seasons[currentSeason].toLowerCase();

  for (var i = 0; i < length; i++){
    $('#cell'+i).removeAttr("data-time");
    var element = $('#cell'+i).find(".plant");
    
    var time = parseFloat($(element).attr("data-time"));
    
    if (time <= 0) continue;
    var type = $(element).attr('data-type');
    
    if (type){
      var object = window[type];
      var canGrowIn = object.growsIn.toLowerCase();
      var seasonMult = (canGrowIn == thisSeason) ? 3 : 1;
      var newTime = parseFloat(time) - growthSpeed/FPS * seasonMult;

      var profit = object.profit*object.efficiency - object.cost;
      var speed = object.timeToGrow / (growthSpeed * seasonMult);
      mps += profit / speed;
    }
    else {
      var newTime = parseFloat(time) - growthSpeed/FPS;
    }
    
    $(element).attr('data-time',newTime);
    var maxTime = $(element).attr('data-timeMax');
    var perc = 100 - (newTime/maxTime)*100;
    
    var plantt = $(element).attr('data-type');
    plantt = String(plantt);
    
    plantt = "<span style='font-size: 10px;'>"+plantt+"</span>"
    
    $(element).html(plantt+"<br>"+Math.ceil(perc)+"%");
    
    var color = "rgb("+Math.floor(255 - (2.55*perc))+","+Math.round(2.55*perc)+",0)";
    if (perc > 99){
      var profit = $(element).attr('data-profit');
      var efficiency = $(element).attr('data-efficiency');
      
      add ("<span style='color: green;'>"+"+£"+simplify(profit*efficiency)+"</span>","log",0,100);
      
      money += parseFloat(profit) * parseFloat(efficiency);
      xp += parseFloat(profit*efficiency*10);
      $(element).remove();
      continue;
    }
    $(element).css({
      backgroundColor: color,
      width: perc+"%",
    })
  }

  $('#mps').html(simplify(mps)+" / sec");

  // summer
  if (currentSeason == 1){
    $('#sun').css({
      opacity: 1,
    })
  }
  // winter
  if (currentSeason == 3){
    $('#sun').css({
      opacity: 0.5,
    })
  }
  
  
  
  for (var s = 0; s < plants.length; s++){
    var p = window[plants[s]];
    $('#'+plants[s]).css("display","none");
    if (p.unlocked){
      $('#'+plants[s]).css("display","initial");
    }
    var info = plants[s]+" efficiency<br>£"+simplify(window[plants[s]].effPrice);
    
    $('#'+plants[s]+"EffBtn").html(info);
    $('#'+plants[s]+"UnlockBtn").html("Unlock "+plants[s]+"<br>£"+simplify(window[plants[s]].unlockPrice))
    if (p.unlocked){
      $('#'+plants[s]+"UnlockBtn").css({display: "none"})
    }
    var price = p.effPrice;
    $('#'+plants[s]+"EffBtn").css({backgroundColor: "grey"})
    if (money >= price){
      $('#'+plants[s]+"EffBtn").css({backgroundColor: "#4CAF50"})
    }
    $('#'+plants[s]+"UnlockBtn").css({
        backgroundColor: "grey",
      })
    if (money >= p.unlockPrice){
      $('#'+plants[s]+"UnlockBtn").css({
        backgroundColor: "#4CAF50",
      })
    }
    if (window[plants[s]].unlocked){
      $('#'+plants[s]+"EffBtn").show();
      $('#'+plants[s]+"EffBar").parent().show();
    } 
    if (window[plants[s]].unlocked == false){
      $('#'+plants[s]+"EffBtn").hide();
      $('#'+plants[s]+"EffBar").parent().hide();
    }
    
    if (window[plants[s]].unlocked){
      $('#'+plants[s + 1]+"UnlockBtn").show();
    }
    else {
      $('#'+plants[s + 1]+"UnlockBtn").hide();
    }
    
    if (money >= p.cost){
      $('#'+plants[s]).css({backgroundColor: "#4CAF50"})
    } else {
      $('#'+plants[s]).css({backgroundColor: "grey"})
    }
    
    
  }
  
  $('#autoFarmBtn').html(autoFarm && autoFarmCrop ? "Auto farm: "+autoFarmCrop : "Auto farm: "+(autoFarm ? "On" : "Off"));
  $('#autoFarmBtn').css({backgroundColor: autoFarm ? "#4CAF50" : "grey"});
  
  var selected = $('#plant').val();
  var object = window[selected];
  info = "<ul>";
  info += "<li>Profit: £"+simplify(object.profit*object.efficiency - object.cost)+"</li><li>Cost: £"+simplify(object.cost)+"</li><li>Growth speed: "+Math.floor(object.timeToGrow/growthSpeed*100)/100+"s<li>Grows in: "+object.growsIn+"</li>";
  document.getElementById("info").innerHTML = info+"</ul>";
  
  var perc = xp/xpN * 100;
  
  $('#levelbar').css({
    width: perc+"%",
  })
  $('#levelbar').html(simplify(xp)+"/"+simplify(xpN)+" Level "+level)
  
  if (xp >= xpN){
    level++;
    xp -= xpN;
    xpN *= Math.PI;
  }

  autoFarmTick();
  
  setTimeout(engine,1000/FPS);
}
engine();

function roundTo(number,dp){
  if (!dp) dp = 2;
  dp = Math.pow(10,dp);
  return Math.floor((number*dp))/dp;
}


function buyMoreSpace(){
  i = $('.tile').length;
  var element = '<div class=tile id=cell'+i+' onclick=plant(this);></div>';
  if (money >= moreSpacePrice){
    money -= moreSpacePrice;
    add ("<span style='color: red;'>"+"-£"+simplify(moreSpacePrice)+"</span>","log",0,100);
    moreSpacePrice *= 1.35;
    $('#map').append(element);
  }
}

function buyMoreGrowthSpeed(){
  if (money >= growthSpeedPrice){
    money -= growthSpeedPrice;
    add ("<span style='color: red;'>"+"-£"+simplify(growthSpeedPrice)+"</span>","log",0,100);
    growthSpeedPrice *= 10;
    growthSpeed += 0.5;
  }
}



function simplify(number) {
  var show = number;
  
  var numberNames = ["","thousand","million","billion","trillion","quadrillion","quintillion","sextillion","septillion","octillion","nonillion","decillion","undecillion","duodecillion","tredecillion","quattuordecillion","quindecillion","sexdecillion","septendecillion","octodecillion","novemdecillion","vigintillion","unvigintillion","duovigintillion","tresvigintillion","quattuorvigintillion","quinvigintillion","sesvigintillion","septemvigintillion","Octovigintillion","Novemvigintillion","Trigintillion","Untrigintillion","Duotrigintillion","Trestrigintillion","Quattuortrigintillion","Quintrigintillion","Sestrigintillion","Septentrigintillion","Octotrigintillion","Noventrigintillion","Quadragintillion","Unquadragintillion","Duoquadragintillion","Tresquadragintillion","Quattuorquadragintillion","Quindragintillion","Sesquadragintillion","Septenquadragintillion","Octoquadragintillion","Novenquadragintillion","Quinquagintillion","Unquinquagintillion","Duoquinquagintillion","Tresquinquagintillion","Quattuorquinquagintillion","Quinquinquagintillion","Sesquinquagintillion","Septenquinquagintillion","Octoquinquagintillion","Novenquinquagintillion","Sexagintillion","Unsexagintillion","Duosexagintillion","Tresexagintillion","Quattuorsexagintillion","Quinsexagintillion","Sesexagintillion","Septensexagintillion","Octosexagintillion","Novensexagintillion","Septuagintillion","Unseptuagintillion","Duoseptuagintillion","Treseptuagintillion","Quattuorseptuagintillion","Quinseptuagintillion","Seseptuagintillion","Septenseptuagintillion","Octoseptuagintillion","Novenseptuagintillion","Octogintillion","Unoctogintillion","Duooctogintillion","Tresoctogintillion","Quattuoroctogintillion","Quinoctogintillion","Sexoctogintillion","Septemoctogintillion","Octooctogintillion","Novemoctogintillion","Nonagintillion","Unnonagintillion","Duononagintillion","Trenonagintillion","Quattuornonagintillion","Quinnonagintillion","Sexnonagintillion","Septenonagintillion","Octononagintillion","Novenonagintillion","Centillion","Uncentillion","Duocentillion","Trescentillion"]
  
  for (var g = 1; g < numberNames.length; g++){
    if (number >= Math.pow(10,g*3) && number < Math.pow(10,(g*3)+3)){
      return Math.floor(show / Math.pow(10,(g*3)-2)) / 100 +" "+numberNames[g];
      break;
    }
    if (g == numberNames.length - 1) {
      return Math.floor(show * 100) / 100;
    }
  }
}

setInterval(function(){
  $('.animation').each(function(){
    $(this).animate({
      top: $(window).height() - 50,
      opacity: 0.2,
    },1000,"easeOutBounce",function(){
      $(this).remove();
    })
  });
  
},100);

function add(value,id,min,max,enabled){
  var popups = document.getElementById("numberPopUps").checked;
  if (!popups && !enabled) return;
  var rand = Math.floor((Math.random()*max)+min);
  var element = '<div class=animation style="left: RANDpx; top: -20px;">'+value+'</div>';
  element = element.replace(/RAND/gi,rand);
  $("#"+id).append(element);
}

// $('select').selectmenu();

function bestCrop(){
  var thisSeason = seasons[currentSeason].toLowerCase();
  var best = null;
  var bestRate = -Infinity;
  var fallback = null;
  var fallbackRate = -Infinity;
  
  for (var a = 0; a < plants.length; a++){
    var object = window[plants[a]];
    if (!object.unlocked) continue;
    if (money < object.cost) continue;
    
    var inSeason = (object.growsIn.toLowerCase() == thisSeason);
    var seasonMult = inSeason ? 3 : 1;
    var net = object.profit * object.efficiency - object.cost;
    var speed = object.timeToGrow / (growthSpeed * seasonMult);
    var rate = net / speed;
    
    if (rate > fallbackRate){
      fallbackRate = rate;
      fallback = plants[a];
    }
    if (inSeason && rate > bestRate){
      bestRate = rate;
      best = plants[a];
    }
  }
  
  return best || fallback;
}

function unlockedSignature(){
  var signature = "";
  for (var a = 0; a < plants.length; a++){
    if (window[plants[a]].unlocked) signature += plants[a] + ",";
  }
  return signature;
}

function autoFarmTick(){
  if (!autoFarm) return;
  
  var signature = unlockedSignature();
  if (autoFarmCrop === null || autoFarmSeason !== currentSeason || autoFarmSignature !== signature){
    autoFarmCrop = bestCrop();
    autoFarmSeason = currentSeason;
    autoFarmSignature = signature;
  }
  
  if (!autoFarmCrop) return;
  
  $('#plant').val(autoFarmCrop);
  
  var length = $('.tile').length;
  for (var f = 0; f < length; f++){
    if (money < window[autoFarmCrop].cost) break;
    var tile = $('#cell'+f);
    if (tile.html() == ""){
      plant(tile[0], autoFarmCrop);
    }
  }
}

function toggleAutoFarm(){
  autoFarm = !autoFarm;
  if (autoFarm){
    autoFarmCrop = null;
    autoFarmSeason = -1;
    autoFarmSignature = "";
  }
}

function fillAll(){
  var selected = $('#plant').val();
  var price = window[selected].cost;
  var length = $('.tile').length;
  
  for (var f = 0; f < length; f++){
    if (money < price) break;
    var tile = $('#cell'+f);
    if (tile.html() == ""){
      plant(tile[0], selected);
    }
  }
}

function upEff(obj){
  var price = window[obj].effPrice;
  if (money >= price && window[obj].efficiency < window[obj].efficiencyMax){
    money -= price;
    window[obj].effPrice *= 1.1;
    window[obj].efficiency += 0.05;
    
    var perc = window[obj].efficiency/window[obj].efficiencyMax*100;
    $('#'+obj+"EffBar").html("x"+(Math.round(window[obj].efficiency*100))/100);
    $('#'+obj+"EffBar").css({
      width: perc+"%",
    })
  }
}

function unlock(obj){
  var price = window[obj].unlockPrice;
  if (money >= price){
    money -= price;
    $('#'+obj+"UnlockBtn").remove();
    window[obj].unlocked = true;
    var name = "£"+window[obj].cost+" "+obj;
  }
}

setInterval(function(){
  
  currentSeason++;
  if (currentSeason >= seasons.length){
    currentSeason = 0;
  }
  
  achievementUnlocked("<code style=font-size:20px;>"+seasons[currentSeason]+" has started!</code>",false)
  
},60000);


function achievementUnlocked(text,title){
  var hasClass = $('.ach').hasClass('achieved');
  if (hasClass) return;
  if (!title) title = false;
  if (title) $('.title').html("Achievement unlocked!");
  $('.detail').html(text);
  $('.ach').addClass("achieved");
  setTimeout(function(){
    $('.ach').removeClass("achieved");
  },5000)
}


window.onmouseover=function(e) {
  if (!holdingMouse) return;
  if (e.target.innerHTML){
    return;
  }
  if (e.target.innerHTML == "" && e.target.className == "tile"){
    plant(e.target);
  }
};


function save(){
  achievementUnlocked("<code style=font-size:20px;>Game has been saved!</code>");
  var tiles = "";
  var length = $('.tile').length;
  for (var a = 0; a < length; a++){
    tiles += $('#cell'+a).html()+"|";
  }
  
  localStorage["money"] = money;
  localStorage["FPS"] = FPS;
  localStorage["moreSpacePrice"] = moreSpacePrice;
  localStorage["growthSpeedPrice"] = growthSpeedPrice;
  localStorage["currentSeason"] = currentSeason;
  localStorage["growthSpeed"] = growthSpeed;
  
  localStorage["tiles"] = tiles;
  
  for (var a = 0; a < plants.length; a++){
    localStorage[plants[a]+".timeToGrow"] = window[plants[a]].timeToGrow;
    localStorage[plants[a]+".profit"] = window[plants[a]].profit;
    localStorage[plants[a]+".cost"] = window[plants[a]].cost;
    localStorage[plants[a]+".unlocked"] = window[plants[a]].unlocked;
    localStorage[plants[a]+".efficiency"] = window[plants[a]].efficiency;
    localStorage[plants[a]+".effPrice"] = window[plants[a]].effPrice;
    localStorage[plants[a]+".efficiencyMax"] = window[plants[a]].efficiencyMax;
    localStorage[plants[a]+".unlockPrice"] = window[plants[a]].unlockPrice;
  }
  
  localStorage["level"] = level;
  localStorage["xp"] = xp;
  localStorage["xpN"] = xpN;
  
}
function load(){
  if (!localStorage["money"]) return;
  achievementUnlocked("<code style=font-size:20px;>Game has been loaded!</code>");
  for (var a = 0; a < plants.length; a++){
    if (isNaN(localStorage[plants[a]+".cost"])){
      continue;
    }
    window[plants[a]].timeToGrow = parseFloat(localStorage[plants[a]+".timeToGrow"]);
    window[plants[a]].profit = parseFloat(localStorage[plants[a]+".profit"]);
    window[plants[a]].cost = parseFloat(localStorage[plants[a]+".cost"]);
    window[plants[a]].unlocked = (localStorage[plants[a]+".unlocked"] == "true");
    window[plants[a]].efficiency = parseFloat(localStorage[plants[a]+".efficiency"]);
    window[plants[a]].effPrice = parseFloat(localStorage[plants[a]+".effPrice"]);
    window[plants[a]].efficiencyMax = parseFloat(localStorage[plants[a]+".efficiencyMax"]);
    window[plants[a]].unlockPrice = parseFloat(localStorage[plants[a]+".unlockPrice"]);
  }
  
  money = parseFloat(localStorage["money"]);
  moreSpacePrice = parseFloat(localStorage["moreSpacePrice"]);
  growthSpeedPrice = parseFloat(localStorage["growthSpeedPrice"]);
  currentSeason = parseInt(localStorage["currentSeason"]);
  growthSpeed = parseFloat(localStorage["growthSpeed"]);
  
  var tiles = localStorage["tiles"];
  
  xp = parseFloat(localStorage["xp"]);
  xpN = parseFloat(localStorage["xpN"]);
  level = parseInt(localStorage["level"]);

  if (localStorage["FPS"]){
    $('#fps').val(localStorage["FPS"]);
  }
  
  tiles = tiles.split("|");
  $('.tile').remove();
  for (var a = 0; a < tiles.length - 1; a++){
    
    var element = '<div class=tile id=cell'+(a)+' onclick=plant(this);></div>';
    $('#map').append(element);
    
    if (tiles[a] == "") continue;
    $('#cell'+a).html(tiles[a]);
  }
  
  if (isNaN(money)) money = 0;
  
}

function gameKeys(){
  var keys = ["money","FPS","moreSpacePrice","growthSpeedPrice","currentSeason","growthSpeed","tiles","level","xp","xpN"];
  for (var a = 0; a < plants.length; a++){
    var p = plants[a];
    keys.push(p+".timeToGrow", p+".profit", p+".cost", p+".unlocked", p+".efficiency", p+".effPrice", p+".efficiencyMax", p+".unlockPrice");
  }
  return keys;
}

function exportGame(){
  save();
  var data = {};
  var keys = gameKeys();
  for (var a = 0; a < keys.length; a++){
    if (localStorage[keys[a]] !== undefined){
      data[keys[a]] = localStorage[keys[a]];
    }
  }
  var blob = new Blob([JSON.stringify(data, null, 2)], {type: "application/json"});
  var url = URL.createObjectURL(blob);
  var link = document.createElement("a");
  link.href = url;
  link.download = "farmer-idle-save-"+Date.now()+".json";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  achievementUnlocked("<code style=font-size:20px;>Game exported!</code>");
}

function importGame(input){
  var file = input.files[0];
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function(e){
    var data;
    try {
      data = JSON.parse(e.target.result);
    } catch (err){
      alert("That file is not valid JSON.");
      return;
    }
    if (data && data.state) data = data.state;
    if (typeof data !== "object" || data === null || Array.isArray(data)){
      alert("That JSON file does not contain a game save.");
      return;
    }
    for (var key in data){
      if (Object.prototype.hasOwnProperty.call(data, key)){
        localStorage[key] = data[key];
      }
    }
    load();
    achievementUnlocked("<code style=font-size:20px;>Game imported!</code>");
  };
  reader.readAsText(file);
  input.value = "";
}

function resetGame(){
  var confirmed = confirm("Reset Farmer Idle? This deletes only the Farmer Idle save in this browser and starts a new game.");
  if (!confirmed) return;
  var keys = gameKeys();
  for (var a = 0; a < keys.length; a++){
    localStorage.removeItem(keys[a]);
  }
  location.reload();
}

setInterval(save,30000);

load();