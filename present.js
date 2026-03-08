var to = nameGirl;
var gift_url = giftUrl;
var gift_image_url = giftImageBox || giftImageBase64

var nametag = document.getElementById("nametag");
var present = document.getElementById("present");
var presentImage = document.getElementById("present-image");

function init() {

  var graphElem = document.querySelector('.present-box > .side.top .to');
  graphElem.setAttribute('data-before', eventName);

  document.querySelector('#card .title-card').innerHTML = `💘${titleCard}💘`;
  

  // ảnh trong thiệp
  document.querySelector('#card .honey').setAttribute('src', cardImage);

  var _giftLink, _giftImg;

  if (gift_url) {
    _giftLink = document.createElement("a");
    _giftLink.href = gift_url;
    _giftLink.target = "_blank";
    presentImage.appendChild(_giftLink);
  }

  if (gift_image_url) {
    _giftImg = document.createElement("img");
    _giftImg.src = gift_image_url;

    if (_giftLink) {
      _giftLink.appendChild(_giftImg);
    } else {
      presentImage.appendChild(_giftImg);
    }
  }

  present.addEventListener("click", function () {
    present.classList.toggle("open");
    document.getElementById('card').classList.add('card-show');
  }, false);

  nametag.innerText = to;
}

init();
function createHeart(){
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "❤";

  heart.style.left = Math.random()*100 + "%";
  heart.style.top = "80%";

  document.body.appendChild(heart);

  setTimeout(()=>{
    heart.remove();
  },4000);
}

setInterval(createHeart,500);
function createFlower(){
  const flower = document.createElement("div");
  flower.className = "flower";
  flower.innerHTML = "🌷";

  flower.style.left = Math.random()*100 + "vw";
  flower.style.animationDuration = (Math.random()*3+4)+"s";

  document.body.appendChild(flower);

  setTimeout(()=>{
    flower.remove();
  },7000);
}

setInterval(createFlower,1200);
function typeEffect(text, element, speed = 40){

  let i = 0;

  function typing(){

    if(i < text.length){

      element.innerHTML += text.charAt(i);

      i++;

      setTimeout(typing, speed);

    }

  }

  typing();

}

typeEffect(contentCard, document.querySelector(".content-card"));
