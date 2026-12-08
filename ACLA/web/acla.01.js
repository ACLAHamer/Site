//-------------------------------------  global data object

var Data = [];
Data["ACLA"] = acla;
Data["HAMER.1"] = hamer1;

//-------------------------------- startup

var Emenu = document.getElementById("ACLAmenu");
var Econtent = document.getElementById("ACLAcontent");
var data = null;
var selectedBook = null;

load("HAMER.1");
select(this.data.firstPage);

function load(PAGE) {
	data = Data[PAGE];
	data.setRootVars();
	data.loadMenu(Emenu);
}

function select(ID) {
	var item = document.getElementById(ID);
	item.click();
}

//-------------------------------- HTML callbacks

function loadHome() {
	load("ACLA");
	select(this.data.firstPage);
}

function clickMenu(ID) {
	var menu = document.getElementById(ID);
	this.data.clickItem(menu);
	this.data.loadContent(menu, Econtent);
}

function openBook(ELEMENT) {
	var title = ELEMENT.alt;
	load(title);
	select(this.data.firstPage);
}

function newtab(URL) {
	if(URL != null) {
		window.open(URL, "_blank");
	}
}

function showHelmutAds(URL) {
	if(URL != null) {
		window.open(URL, "_blank");
	}
	this.clickMenu("ACLAresource");
	var selector = document.getElementById("ACLAselectResource");
	selector.value = '2'; // helmut ads
   var e = new Event("change");
   selector.dispatchEvent(e);
}

function previewLink() {
	var endnote = getEndnote();
	var message = this.data.endnote.previewLink(endnote);
	this.loadFooter(message);
}

function original() {
	var url = this.data.endnote.getOriginalURL(getEndnote());
	newtab(url);
	this.resetInput();
}

function archive() {
	var url = this.data.endnote.getArchiveURL(getEndnote());
	newtab(url);
	this.resetInput();
}

function changeResource(ELEMENT) {
	var option = ELEMENT.options[ELEMENT.selectedIndex];
	this.loadFooter(this.data.resources[option.value]);
}

function loadFooter(HTML) {
	var footer = document.getElementById("ACLAfooter");
	footer.innerHTML = HTML;
}

//-------------------------------- utility

function resetInput() {
	var input = document.getElementById("ACLAendnote");
	input.value = ""; // clear user input field
	input.focus();
	this.loadFooter("");
}

function getEndnote() {
	var input = document.getElementById("ACLAendnote");
	return input.value;
}


