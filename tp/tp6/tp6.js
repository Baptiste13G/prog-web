var computeColor = function (c) {
  if (c === 'white') {
    return 'yellow';
  } else {
    return 'white';
  }
};

var computeImage = function (c) {
  if (c === 'images/images.jpeg') {
    return 'images/images1.jpeg';
  } else if (c === 'images/images1.jpeg') {
    return 'images/images2.jpeg';
  } else if (c === 'images/images2.jpeg') {
    return 'images/images3.jpeg';
  } else {
    return 'images/images.jpeg';
  }
};

var myMain = function () {
    /*var p = document.getElementById('div');
    p.onclick = function () {
        p.style.backgroundColor = computeColor(p.style.backgroundColor);
    };
    var p = document.getElementById('div');
    p.onmouseenter = function () {
        p.style.backgroundColor = computeColor(p.style.backgroundColor);
    };
    var p = document.getElementById('div');
    p.onmouseleave = function () {
        p.style.backgroundColor = computeColor(p.style.backgroundColor);
    };*/
  var p = document.getElementById('div');
  var courant = 'images/images.jpeg';

  p.onmouseenter = function () {
    courant = computeImage(courant);
    p.style.backgroundImage = 'url(' + courant + ')';
  };

  p.onmouseleave = function () {
    courant = computeImage(courant);
    p.style.backgroundImage = 'url(' + courant + ')';
  };
};

document.addEventListener('DOMContentLoaded', myMain);