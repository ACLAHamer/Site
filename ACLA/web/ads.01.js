//-------------------------------------  ads

function Ads(DATA) {
	this.data = DATA;
	this.linksHTML = "";
	for(let ad=0; ad<DATA.length; ad++) {
		let item = "<a href=\'"
					+ this.getProductLink(ad)
					+ "\' target=\'_blank\'>"
					+ DATA[ad][0]
					+ "</a><p>";
		this.linksHTML += item;
	}
}

/*
		["Biological handedness (VIDEO, MP3 + PDF)",
//      https://germanische-heilkunde.at/produkt/biological-handedness-video-mp3-pdf/ref/181/?lang=en
		 "biological-handedness-video-mp3-pdf",
//		 "https://germanische-heilkunde.at/wp-content/uploads/2021/03/biological-handedness.jpg"
		 "2021/03/biological-handedness.jpg"
		],
*/

Ads.prototype.chooseAd = function() {
	return Math.floor(Math.random() * this.data.length);
}

Ads.prototype.getTitle = function(AD) {
	var html = "Helmut Pilhar English Language Training Material: " + this.data[AD][0];
	return html;
}

Ads.prototype.getProductLink = function(AD) {
	var html = this.data[AD][1];
	return "https://germanische-heilkunde.at/produkt/" + html + "/ref/181/?lang=en";
}

Ads.prototype.getThumbLink = function(AD) {
	var html = this.data[AD][2];
	return "https://germanische-heilkunde.at/wp-content/uploads/" + html;
}

Ads.prototype.getAdHTML = function() {
	var html = "<img width=\"100\" height=\"100\" src=";
	var ad = this.chooseAd();
	html += this.getThumbLink(ad);
	html += " title=\'" + this.getTitle(ad) + "\'";
	html += " onclick=showHelmutAds(\'" + this.getProductLink(ad) + "\')><br>";
	html += "<img width=\"100\" height=\"18\" src=\'images/HAMER.1/helmut.png\'>";
	return html;
}

