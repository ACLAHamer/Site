//-------------------------------------  endnotes

function Endnote(DATA) {
	this.data = DATA;
}

Endnote.prototype.sanityCheckEndnote = function(VALUE) {
	var value = parseInt(VALUE, 10); // int value of user input string
	if(VALUE == value) { // check if integer
		if(value > 0 && value <= this.data.length) return value-1; // normalize
	}
	return -1;	
}

Endnote.prototype.isURL = function(VALUE) {
	return VALUE.substr(0,4) == "http";
}

Endnote.prototype.preview = function(ENDNOTE, URL) {
	var n = URL.length - 1;
	if(URL.charAt(n) == '/') {
		URL = URL.substring(0,n); // drop the trailing '/'
	}
	n = URL.indexOf("//");
	var root = URL.substring(n+2, URL.length);
	var j = root.indexOf("/"); // end of root
	if(j >= 0) {
		n += j + 2; // // don't forget the "//" (+2)
		if(URL.length-1 > n) { // compare total characters
			URL = URL.substring(0,n) + "/...";
		}
	}
	var preview = URL + "<br>" + this.data[ENDNOTE][1];
	return preview;
}

Endnote.prototype.previewLink = function(INPUT) {
	var endnote = this.sanityCheckEndnote(INPUT);
	var message = INPUT.length > 0 ? "not a valid endnote" : "";
	if(endnote >= 0) {
		var url = this.data[endnote][0];
		message = this.isURL(url) ? this.preview(endnote, url) : url;
	}
	return message;
}

Endnote.prototype.getOriginalURL = function(INPUT) {
	var endnote = this.sanityCheckEndnote(INPUT);
	var url = this.data[endnote][0];
	if(!this.isURL(url)) {
		url = null;
	}
	return url;
}

Endnote.prototype.getArchiveURL = function(INPUT) {
	var endnote = this.sanityCheckEndnote(INPUT);
	var url = this.data[endnote][0];
	if(this.isURL(url)) {
		url = "http://web.archive.org/web/2017/" + url;
	}
	else {
		url = null;
	}
	return url;
}
