var hamer1 = {
	menuHTML: 
		"<section class=ACLAmenuItem id=ACLAHAMER.1 title='ACLA home' onclick=clickMenu(this.id)><img src='images/HAMER.1/cover.png'>edition 1</section>" +
		"<section class=ACLAmenuItem id=ACLAendnotes title='easy endnote links' onclick=clickMenu(this.id)>endnotes</section>" +
		"<section class=ACLAmenuItem id=ACLAbuy title='purchase a paperback' onclick=clickMenu(this.id)>buy</section>" +
		"<section class=ACLAmenuItem id=ACLAstudy onclick=clickMenu(this.id)>formal education</section>" +
		"<section class=ACLAmenuItem id=ACLAguest title='showcase guest website' onclick=clickMenu(this.id)>disease is<br>different</section>" +
		"<section class=ACLAmenuItem id=ACLAresource title='related resources' onclick=clickMenu(this.id)>resources</section>" +
		"<section class=ACLAmenuItem id=ACLAblog title='blog' onclick=clickMenu(this.id)>blog</section>" +
		"<section class=ACLAmenuItem id=ACLAdiagrams title='enlarged in-book diagrams' onclick=clickMenu(this.id)>diagrams</section>" +
		"<section class=ACLAmenuItem id=ACLAsocial title='links' onclick=clickMenu(this.id)>social<br>media</section>",
	endnotesHTML:
		"<section>Simply enter the desired endnote below and press return (clicks appropriate button for you) " +
		"or manually click either button to visit that link in a new tab.<p>" +
		"'Original' links may no longer be valid, in which case, an archive of the original must suffice.<p>" +
		"</section>" +
		"<section id=ACLAwrapper>" + 
		"<input id=ACLAendnote class=ACLAinput size=15 maxlength=3 type=numeric pattern='\d*' oninput='previewLink();' autocomplete='off'>&nbsp;&nbsp;" +
		"<button onclick=original() id=ACLAoriginal class=ACLAbutton>original</button>&nbsp;&nbsp;" + 
		"<button onclick=archive() id=ACLAarchive class=ACLAbutton>archive</button>&nbsp;&nbsp;" + 
		"</section>" +
		"<section id=ACLAfooter></section>",
	buyHTML:
		"<section>" +
		"This book is available in quality paperback form from Amazon<br> " +
		"Click the flag below for the appropriate store." +
		"</section>" +
		"<section class=ACLAwrapper>" +
		"<section class=ACLAicon title='.com' onclick=newtab('https://www.amazon.com/dp/1732087709/')>🇺🇸</section>" +
		"<section class=ACLAicon title='.ca' onclick=newtab('https://www.amazon.ca/Hamer-Critical-Look-At-Healthcare/dp/1732087709/ref=sr_1_1?keywords=mark+hanley&qid=1577806576&sr=8-1/')>🇨🇦</section>" +
		"<section class=ACLAicon title='.co.uk' onclick=newtab('https://www.amazon.co.uk/Hamer-Critical-Look-At-Healthcare/dp/1732087709/ref=sr_1_1?s=books&ie=UTF8&qid=1531141090&sr=1-1&keywords=9781732087705')>🇬🇧</section>" +
		"<section class=ACLAicon title='.de' onclick=newtab('https://www.amazon.de/Hamer-Critical-Look-At-Healthcare/dp/1732087709/ref=sr_1_1?s=books&ie=UTF8&qid=1531139404&sr=8-1&keywords=9781732087705')>🇩🇪</section>" +
		"<section class=ACLAicon title='.com.au' onclick=newtab('https://www.amazon.com.au/Hamer-Critical-Look-At-Healthcare/dp/1732087709/ref=sr_1_12?keywords=mark+hanley&qid=1577806902&sr=8-12')>🇦🇺</section>" +
		"<section class=ACLAicon title='.es' onclick=newtab('https://www.amazon.es/Hamer-Critical-Look-At-Healthcare/dp/1732087709/ref=sr_1_1?ie=UTF8&qid=1531141446&sr=8-1&keywords=9781732087705')>🇪🇸</section>" +
		"<section class=ACLAicon title='.it' onclick=newtab('https://www.amazon.it/Hamer-Critical-Look-At-Healthcare/dp/1732087709/ref=sr_1_1?ie=UTF8&qid=1531141643&sr=8-1&keywords=9781732087705')>🇮🇹</section>" +
		"<section class=ACLAicon title='.fr' onclick=newtab('https://www.amazon.fr/Hamer-Critical-Look-At-Healthcare/dp/1732087709/ref=sr_1_1?ie=UTF8&qid=1531141268&sr=8-1&keywords=9781732087705')>🇫🇷</section>" +
		"<section class=ACLAicon title='.co.jp' onclick=newtab('https://www.amazon.co.jp/dp/1732087709')>🇯🇵</section>" +
		"<section class=ACLAicon title='.nl' onclick=newtab('https://www.amazon.nl/Hamer-Critical-Look-At-Healthcare/dp/1732087709/ref=sr_1_1?__mk_nl_NL=ÅMÅŽÕÑ&keywords=1732087709&qid=1676222143&sr=8-1')>🇳🇱</section>" +
		"<section class=ACLAicon title='.pl' onclick=newtab('https://www.amazon.pl/Hamer-Critical-Look-At-Healthcare/dp/1732087709/ref=sr_1_1?__mk_pl_PL=ÅMÅŽÕÑ&crid=2BT3V0J47FK5H&keywords=1732087709&qid=1676222368&sprefix=%2Caps%2C644&sr=8-1')>🇵🇱</section>" +
		"<section class=ACLAicon title='.se' onclick=newtab('https://www.amazon.se/Hamer-Critical-Look-At-Healthcare/dp/1732087709/ref=sr_1_1?crid=34BO6YVZIWPHM&keywords=1732087709&qid=1676222457&sprefix=1732087709%2Caps%2C247&sr=8-1')>🇸🇪</section>" +
		"</section>",
	studyHTML:
		"<section>" +
		"Are you interested in a university level GNM education?<p> " +
		"Dr. Hamer's original material as presented by Helmut Pilhar " +
		"is now available in English!<br> " +
		"</section>" +
		"<section class=ACLAwrapperAffiliate>" +
		"<section class=ACLAicon title='self study' onclick=newtab('https://www.ghk-pilharacademy.com/courses/GHK-selfstudy?ref=fa7631')>" +
		"<img src='images/affiliate/PilharAcademy/selfstudy.png'>" +
		"</section>" +
		"<section class=ACLAicon title='associate' onclick=newtab('https://www.ghk-pilharacademy.com/courses/ghk-associate?ref=fa7631')>" +
		"<img src='images/affiliate/PilharAcademy/associate.png'>" +
		"</section>" +
		"<section class=ACLAicon title='educator' onclick=newtab('https://www.ghk-pilharacademy.com/courses/ghk-educator?ref=fa7631')>" +
		"<img src='images/affiliate/PilharAcademy/educator.png'>" +
		"</section>" +
		"</section>",
	guestHTML:
		"I have collaborated with the author of what is " +
		"in my opinion an excellent introduction to GNM " +
		"by translating his site from German to English shortly after its debut.<p>" +
		"The site URL is http://disease-is-different.com " +
		"and can be reached by clicking the screenshot below. " +
		"It is available in 16 languages as of August 2023.<p>" +
		"<section title=http://disease-is-different.com>" +
		"<img src='images/HAMER.1/did.png' class=ACLApicture onclick=newtab('http://disease-is-different.com')>" +
		"</section>",
	resourceHTML:
		"<section>" +
		"Here is my collection of resources related to this book. " +
		"They are all links to web resources, so simply select a category and click the desired link.<p>" +
		"</section>" +
		"<section>" +
		"<select id=ACLAselectResource class=ACLAselector onchange=\"changeResource(this)\">" +
		"<option disabled selected>select a category</option>" +
		"<option value=0>GNM Practitioners</option>" +
		"<option value=1>English Language Websites</option>" +
		"<option value=2>English Language Books</option>" +
		"<option value=3>German Language Resources</option>" +
		"</select>" +
		"</section>" +
		"<section id=ACLAfooter>" +
		"Links will appear here after you select a category." + 
		"</section>",
	blogHTML:
		"<section>" +
		"Think of this section as an addendum to my book; thoughts occurring after its publication.<p>" +
		"The prefix numbers to the articles imply an order in which to best read these thoughts, as " +
		"there are often prerequisite concepts, which I do not wish to endlessly repeat.<p>" +
		"</section>" +
		"<section id=ACLAfooter>" +
		"<a target='_blank' href='https://acriticallookat.com/blog/001-Introduction.pdf'>001 - Introduction (26Aug2022)</a><p>" +
		"<a target='_blank' href='https://acriticallookat.com/blog/002-LearnWhileWell.pdf'>002 - Learn While Well (30Aug2022)</a><p>" +
		"<a target='_blank' href='https://acriticallookat.com/blog/003-Progress.pdf'>003 - Progress (02Sept2022)</a><p>" +
		"<a target='_blank' href='https://acriticallookat.com/blog/004-PandemicParanoia.pdf'>004 - Pandemic Paranoia (05Sept2022)</a><p>" +
		"<a target='_blank' href='https://acriticallookat.com/blog/005-OneSize.pdf'>005 - One Size (17Nov2022)</a><p>" +
		"</section>",
	practitionersHTML:
		"<a href='https://mindtreehealth.co' target='_blank'>Lishui Springford</a><p>" +		
		"<a href='http://www.newmedicineonline.com' target='_blank'>Dr. Neal Smookler</a><p>" +
		"<a href='https://www.andilockemears.com/' target='_blank'>Andi Locke Mears</a><p>" +
		"<a href='https://www.drmelissasell.com' target='_blank'>Dr. Melissa Sell</a><p>" +
		"<a href='https://mikkabarkman.com' target='_blank'>Mikka Barkman</a><p>" +
		"<a href='https://nelliebwell.com' target='_blank'>Nellie Barnett</a><p>" +
		"<a href='https://www.germannewmedicine-au.com' target='_blank'>Dr. Douglas Price</a><p>" +
		"<a href='http://www.newmedicine.ca' target='_blank'>Isledora Laker</a><p>" +
		"<a href='https://freyakellet.com' target='_blank'>Freya Kellet</a><p>",
	englishWebsitesHTML:
		"<a target='_blank' href='http://learninggnm.com'>Caroline Markolin website</a><p>" +
		"<a target='_blank' href='http://learninggnm.com/SBS/documents/sbs_index.html'>Caroline Markolin's A-Z Index</a><p>" +
		"<a target='_blank' href='https://www.newmedicineonline.com/conditions/'>Dr. Neal Smookler's conditions page</a><p>" +
		"<a target='_blank' href='https://ghkglobal.org'>GHk Global</a><p>" +
		"<a target='_blank' href='https://danny-carroll.com'>Danny Carroll</a><p>" +
		"<a target='_blank' href='https://www.youtube.com/@ghk-academy'>Nataliya & John Holledauer GHk Academy</a><p>" +
		"<a target='_blank' href='https://podcasts.apple.com/us/podcast/mind-over-symptom/id1135291574'>Mind Over Symptom podcast</a><p>" +
		"<a target='_blank' href='https://freyakellet.com/gnmstories'>GNM Stories podcast</a><p>" +
		"<a target='_blank' href='https://en.germanische-heilkunde-dr-hamer.com'>Dr. Hamer website</a><p>" +
		"<section class=ACLAstudy onclick=clickMenu('ACLAstudy')>Pilhar Academy</section><p>" +
		"<section class=ACLAguest onclick=clickMenu('ACLAguest')>Disease Is Different</section><p>",
	englishBooksHTML:
		"<section class=ACLAbook onclick=clickMenu('ACLAbuy')>HAMER edition 1 : Mark Hanley</section><p>" +
		"<a target='_blank' href='https://amici-di-dirk.com/?product=scientific-chart-of-germanic-new-medicine'>The Scientific Chart : Dr. Ryke Geerd Hamer</a><p>" +
		"<a target='_blank' href='https://www.amazon.com/gp/product/0755214706/ref=dbs_a_def_rwt_bibl_vppi_i0'>The Ultimate Conspiracy : James McCumiskey</a><p>" +
		"<a target='_blank' href='https://www.amazon.com/New-Medicine-Understanding-Biological-Programs/dp/3936830533/ref=sr_1_2?dchild=1&qid=1600265812&refinements=p_27%3ALars+P+Kronlob&s=books&sr=1-2&text=Lars+P+Kronlob'>The New Medicine : Lars P Kronlob</a><p>" +
		"<a target='_blank' href='https://www.amazon.com/German-New-Medicine-Experiences-Practice/dp/107111395X/ref=tmm_pap_swatch_0?_encoding=UTF8&qid=1600265913&sr=1-1'>German New Medicine Experiences in Practice : Dr. Katherine Willow</a><p>" +
		"<a target='_blank' href='https://www.amazon.com/Psychic-Roots-Disease-Medicine-Color/dp/1948909006/ref=sr_1_1?dchild=1&keywords=bjorn+eybl&qid=1600265227&s=books&sr=1-1'>The Psychic Roots of Disease: A New Medicine : Dr. Björn Eybl</a><p>" +
		"<a target='_blank' href='https://www.amazon.com/dp/1915838010?psc=1&ref=ppx_yo2ov_dt_b_product_details'>Terminal Cancer is a Misdiagnosis : Danny Carroll</a><p>" +
		"<a target='_blank' href='https://www.amazon.com/Biogenealogy-Sourcebook-Healing-Resolving-Traumas/dp/1594772061/ref=tmm_pap_swatch_0?_encoding=UTF8&qid=1600266008&sr=1-1'>The Biogenealogy Sourcebook : Dr. Christian Flèche</a><p>" +
		"<a target='_blank' href='https://www.amazon.com/gp/product/1594770891/ref=dbs_a_def_rwt_bibl_vppi_i0'>Biogeneology: Decoding the Psychic Roots of Illness : Patrick Obissier</a><p>" +
		"<a target='_blank' href='https://www.amazon.com/gp/product/B00276HAWG/ref=dbs_a_def_rwt_bibl_vppi_i0'>Nourishing Traditions : Sally Fallon</a><p>" +
		"<a target='_blank' href='https://www.amazon.com/Fresh-Vegetable-Fruit-Juices-Walker/dp/089019033X/ref=tmm_pap_swatch_0?_encoding=UTF8&qid=1600266184&sr=1-1'>Fresh Vegetable and Fruit Juices : Norman Walker</a><p>" +
		"<a target='_blank' href='https://www.amazon.com/dp/0915811308?tag=smgglusdsadts-20&ref=&adgrpid=195855865605&hvpone=&hvptwo=&hvadid=812901959442&hvpos=&hvnetw=s&hvrand=7421001436384107027&hvqmt=a&hvdev=c&hvdvcmdl=&hvlocint=&hvlocphy=1027744&hvtargid=kwl-2484167636399&hvext=374052592552&hvcampaign=23946688225&hydadcr=11287_13715870_2515166&mcid=&hvocijid=7421001436384107027--&hvexpln=0&language=en_US'>The Persecution and Trial of Gaston Naessens : Christopher Bird</a><p>" +
		"<a target='_blank' href='https://www.amazon.com/gp/product/0646195417/ref=as_li_tl?ie=UTF8&camp=1789&creative=9325&creativeASIN=0646195417&linkCode=as2&tag=acriticallook-20&linkId=22d28f79e83a25ddf2a6d1b88ff214bf'>The Dream and Lie of Louis Pasteur : R. B. Pearson</a><p>" +
		"<a target='_blank' href='https://www.amazon.com/Fear-Invisible-Janine-Roberts/dp/0955917727/ref=sr_1_2?dchild=1&qid=1600266378&refinements=p_27%3AJanine+Roberts&s=books&sr=1-2&text=Janine+Roberts'>Fear Of The Invisible : Janine Roberts</a><p>" +
		"<a target='_blank' href='https://www.amazon.com/Virus-Mania-COVID-19-Hepatitis-Billion-Dollar/dp/375194253X/ref=tmm_pap_swatch_0?_encoding=UTF8&qid=&sr='>Virus Mania : Torsten Engelbrecht</a><p>",
	germanResourcesHTML:
		"<a target='_blank' href='https://germanischeheilkunde-drhamer.com'>Dr. Hamer website</a><p>" +
		"<a target='_blank' href='https://amici-di-dirk.com/?page_id=3879'>Dr. Hamer bookstore</a><p>" +
		"<a target='_blank' href='http://www.drrykegeerdhamer.com/abschied/abschied.php'>Dr. Hamer condolence (requires Firefox)</a><p>" +
		"<a target='_blank' href='https://germanische-heilkunde.at'>Helmut Pilhar website</a><p>" +
		"<a target='_blank' href='https://www.neue-medizin-medium.de/andreas-baumeister/'>Andreas Baumeister website</a><p>" +
		"<a target='_blank' href='https://www.youtube.com/@AndreasBaumeister'>Andreas Baumeister youtube channel</a><p>" +
		"<a target='_blank' href='https://www.5bn-spurenleser.de'>5BN courses and live workshops</a><p>" +
		"<a target='_blank' href='http://www.neue-medizin.de'>GNM website</a><p>",
	diagramsHTML:
		"<section>" +
		"The diagrams in the book are logically restricted to the physical size of the book. " +
		"To expand, please click on the diagrams below.<p>" + 
		"</section>" +
		"<section class=ACLAwrapper>" +
		"<section class=ACLAicon title='back cover of the book'>" +
		"<img src='images/HAMER.1/thumbs/back.png' onclick=newtab('http://acriticallookat.com/images/HAMER.1/diagrams/back.png')>" +
		"</section>" +
		"<section class=ACLAicon title='DHS timeline'>" +
		"<img src='images/HAMER.1/thumbs/dhs.png' onclick=newtab('http://acriticallookat.com/images/HAMER.1/diagrams/dhs.png')>" +
		"</section>" +
		"<section class=ACLAicon title='Polio vs Pesticide graph'>" +
		"<img src='images/HAMER.1/thumbs/polio.png' onclick=newtab('http://acriticallookat.com/images/HAMER.1/diagrams/polio.png')>" +
		"</section>" +
		"<section class=ACLAicon title='16 stage somatid cycle'>" +
		"<img src='images/HAMER.1/thumbs/somatid.png' onclick=newtab('http://acriticallookat.com/images/HAMER.1/diagrams/somatid.png')>" +
		"</section>" +
		"<section class=ACLAicon title='GNM terms'>" +
		"<img src='images/HAMER.1/thumbs/terms.png' onclick=newtab('http://acriticallookat.com/images/HAMER.1/diagrams/terms.png')>" +
		"</section>" +
		"<section class=ACLAicon title='5 biological natural laws of GNM'>" +
		"<img src='images/HAMER.1/thumbs/5laws.png' onclick=newtab('http://acriticallookat.com/images/HAMER.1/diagrams/5laws.png')>" +
		"</section>" +
		"<section class=ACLAicon title='Copyright page'>" +
		"<img src='images/HAMER.1/thumbs/copyright.png' onclick=newtab('http://acriticallookat.com/images/HAMER.1/diagrams/copyright.png')>" +
		"</section>" +
		"<section class=ACLAicon title='Table Of Contents'>" +
		"<img src='images/HAMER.1/thumbs/toc.png' onclick=newtab('http://acriticallookat.com/images/HAMER.1/diagrams/toc.png')>" +
		"</section>" +
		"<section class=ACLAicon title='Introduction page 1'>" +
		"<img src='images/HAMER.1/thumbs/intro1.png' onclick=newtab('http://acriticallookat.com/images/HAMER.1/diagrams/intro1.png')>" +
		"</section>" +
		"<section class=ACLAicon title='Introduction page 2'>" +
		"<img src='images/HAMER.1/thumbs/intro2.png' onclick=newtab('http://acriticallookat.com/images/HAMER.1/diagrams/intro2.png')>" +
		"</section>" +
		"<section class=ACLAicon title='Introduction page 3'>" +
		"<img src='images/HAMER.1/thumbs/intro3.png' onclick=newtab('http://acriticallookat.com/images/HAMER.1/diagrams/intro3.png')>" +
		"</section>" +
		"<section class=ACLAicon title='Introduction page 4'>" +
		"<img src='images/HAMER.1/thumbs/intro4.png' onclick=newtab('http://acriticallookat.com/images/HAMER.1/diagrams/intro4.png')>" +
		"</section>" +
		"<section class=ACLAicon title='Introduction page 5'>" +
		"<img src='images/HAMER.1/thumbs/intro5.png' onclick=newtab('http://acriticallookat.com/images/HAMER.1/diagrams/intro5.png')>" +
		"</section>" +
		"</section>",
	socialHTML:
		"<section>" +
		"I maintain a modest presence on social media. " + 
		"Click the icons below to access.<p>" +
		"</section>" +
		"<section class=ACLAwrapper>" +
		"<section class=ACLAicon title='youtube.com'>" +
		"<img src='images/social/youtube.png' onclick=newtab('https://www.youtube.com/channel/UC0rl-NH2fTVvEIy7n3fHpDg')>" +
		"</section>" +
		"<section class=ACLAicon title='facebook.com')>" +
		"<img src='images/social/facebook.png' onclick=newtab('https://www.facebook.com/mark.hanley.31392')>" +
		"</section>" +
		"<section class=ACLAicon title='substack.com')>" +
		"<img src='images/social/substack.png' onclick=newtab('https://aclahealthcare.substack.com')>" +
		"</section>" +
		"<section class=ACLAicon title='goodreads.com')>" +
		"<img src='images/social/goodreads.png' onclick=newtab('https://www.goodreads.com/book/show/40617920-hamer')>" +
		"</section>" +
		"</section>",

	firstPage: "ACLAendnotes",		
	selectedMenuItem: null,
	resources: [],

	setRootVars: function() {
		let style = document.body.style;
		style.setProperty('--base-bg-color',      "#ffff00");
		style.setProperty('--base-text-color',    "#000000");
		style.setProperty('--content-bg-color',   "#ffff00");
		style.setProperty('--content-text-color', "#000000");
		style.setProperty('--menu-bg-color',      "#ff9900");
		style.setProperty('--menu-text-color',    "#ffffff");
		style.setProperty('--hover-bg-color',     "#ff0000");
		style.setProperty('--hover-text-color',   "#ffffff");
	},
	loadMenu: function(MENU_ELEMENT) {
		this.resources = [];
		this.resources.push(this.practitionersHTML);
		this.resources.push(this.englishWebsitesHTML);
		this.resources.push(this.englishBooksHTML);
		this.resources.push(this.germanResourcesHTML);
		MENU_ELEMENT.innerHTML = this.menuHTML;
//		document.getElementById("ACLAHELMUT").innerHTML = this.ads.getAdHTML();
//		setInterval(
//			function(){
//				document.getElementById("ACLAHELMUT").innerHTML = this.data.ads.getAdHTML();
//			}, 5000);
	},
//	loadAd: function() {
//		var ad = document.getElementById("ACLAHELMUT");
//		ad.innerHTML = ads.getAdHTML();
//	},
	loadContent: function(MENU_ELEMENT, CONTENT_ELEMENT) {
		var id = MENU_ELEMENT.id;
		switch(id) {
			case "ACLAHAMER.1" :
				loadHome();
				break;
			case "ACLAendnotes" :
				CONTENT_ELEMENT.innerHTML = this.endnotesHTML;
				var input = document.getElementById("ACLAendnote");
				input.focus();
				input.placeholder = "endnote (1-" + this.endnote.data.length + ")";
				input.addEventListener("keyup", function(event) {
  					event.preventDefault();
  					if (event.keyCode === 13) {
  						var footer = document.getElementById("ACLAfooter");
  						var button = footer.innerText.includes("SEE ARCHIVE") ? "ACLAarchive" : "ACLAoriginal";
     					document.getElementById(button).click();
  					}
				});
				break;
			case "ACLAbuy" :
				CONTENT_ELEMENT.innerHTML = this.buyHTML;
				break;
			case "ACLAstudy" :
				CONTENT_ELEMENT.innerHTML = this.studyHTML;
				break;
			case "ACLAguest" :
				CONTENT_ELEMENT.innerHTML = this.guestHTML;
				break;
			case "ACLAresource" :
				CONTENT_ELEMENT.innerHTML = this.resourceHTML;
				break;
			case "ACLAblog" :
				CONTENT_ELEMENT.innerHTML = this.blogHTML;
				break;
			case "ACLAdiagrams" :
				CONTENT_ELEMENT.innerHTML = this.diagramsHTML;
				break;
			case "ACLAsocial" :
				CONTENT_ELEMENT.innerHTML = this.socialHTML;
				break;
		};
	},
	clickItem: function(ELEMENT) {
		if(this.selectedMenuItem != null) {
			this.selectedMenuItem.className = "ACLAmenuItem";
		}
		this.selectedMenuItem = ELEMENT;
		this.selectedMenuItem.className = "ACLAactive ACLAmenuItem";
	},

//-------------------------------------  ads

	ads: new Ads( [
		["Biological handedness (VIDEO, MP3 + PDF)",
//      https://germanische-heilkunde.at/produkt/biological-handedness-video-mp3-pdf/ref/181/?lang=en
		 "biological-handedness-video-mp3-pdf",
//		 "https://germanische-heilkunde.at/wp-content/uploads/2021/03/biological-handedness.jpg"
		 "2021/03/biological-handedness.jpg"
		],
		["History of Development (VIDEO, MP3 + PDF)",
		 "history-of-development-video-mp3-pdf",
		 "2021/03/history-of-development-bundle.jpg"
		],
		["Psychoses Products-Bundle",
		 "psychoses-products-bundle",
		 "2021/08/1-1.png"
		],
		["1st Biological Law of Nature (VIDEO, MP3 + PDF)",
		 "1st-biological-law-of-nature-bundle",
		 "2021/08/1st-biological-natural-law-bundle.jpg"
		],
		["I WANT MY BABY BACK! – eBook + Audiobook",
		 "i-want-my-baby-back-bundle",
		 "2021/08/baby-bundle-english-flag.jpg"
		],
		["Synchronicity (VIDEO, MP3 + PDF)",
		 "synchronicity-video-mp3-pdf",
		 "2021/08/synchronicity-bundle.jpg"
		],
		["Conflict Courses Germanische Heilkunde (VIDEO, MP3 + PDF)",
		 "conflict-courses-germanische-heilkunde-video-mp3-pdf",
		 "2021/10/conflict-courses-braun.jpg"
		],
		["Introductory Lecture Germanische Heilkunde (VIDEO, MP3 + PDF)",
		 "introductory-lecture-germanische-heilkunde-video-mp3-pdf",
		 "2021/10/introductory-lecture-bundle.jpg"
		],
		["Tracks - Allergies and All Chronic Diseases (VIDEO, MP3 + PDF)",
		 "tracks-video-mp3-pdf",
		 "2021/10/tracks-bundle-1.jpg"
		],
		["2nd & 3rd Biological Law of Nature (VIDEO, MP3 + PDF)",
		 "2nd-3rd-biological-law-of-nature-video-mp3-pdf",
		 "2021/11/2nd-and-3rd-law-bundle.jpg"
		],
		["Brain Relays/The Brain Map (VIDEO, MP3 + PDF)",
		 "brain-elays-he-brain-map-video-mp3-pdf",
		 "2021/11/brain-relays-the-brain-map.jpg"
		],
		["The Common Threads - Basics Review (VIDEO, MP3 + PDF)",
		 "the-common-threads-basics-review-video-mp3-pdf",
		 "2021/11/the-common-threads-bundle.jpg"
		],
		["The Therapy in Germanische Heilkunde (VIDEO, MP3 + PDF)",
		 "therapy-germanische-heilkunde-video-mp3-pdf",
		 "2021/11/therapy-germanische-heilkunde.jpg"
		],
		["4th & 5th Biological Law of Nature (VIDEO, MP3 + PDF)",
		 "4th-5th-biological-law-of-nature-video-mp3-pdf",
		 "2021/12/4-5-biological-law-of-nature-bundle_en.jpg"
		],
		["Basic Products-Bundle",
		 "basic-products-bundle",
		 "2021/12/all-basic-videos-bundle..png"
		],
		["Computed Tomography & Hamer Focus (VIDEO, MP3 + PDF)",
		 "computed-tomography-hamer-focus-video-mp3-pdf",
		 "2021/12/computed-tomography-hamer-focus.jpg"
		],
		["Kidney Collecting Tubule (VIDEO, MP3 + PDF)",
		 "kidney-collecting-tubule-video-mp3-pdf",
		 "2021/12/en-sbs-kidney-collecting-tubule-bundle.jpg"
		],
		["Therapy in Conventional Medicine (VIDEO, MP3 + PDF)",
		 "therapy-in-conventional-medicine-video-mp3-pdf",
		 "2021/12/therapy-conventional-medicine.jpg"
		],
		["Breast (VIDEO, MP3 + PDF)",
		 "breast-video-mp3-pdf",
		 "2022/01/bundle-sbs-breast-en.jpg"
		],
		["Eye (VIDEO, MP3 + PDF)",
		 "eye-video-mp3-pdf",
		 "2022/01/bundle-sbs-eye-en.jpg"
		],
		["Ovary & Testis (VIDEO, MP3 + PDF)",
		 "ovary-testis-video-mp3-pdf",
		 "2022/01/bundle-sbs-ovary-testicle-en.jpg"
		],
		["Pregnancy Part 1 (VIDEO, MP3 + PDF)",
		 "pregnancy-part-1-video-mp3-pdf",
		 "2022/01/bundle-sbs-pregnancy-part-1-en.jpg"
		],
		["Pregnancy Part 2 (VIDEO, MP3 + PDF)",
		 "pregnancy-part-2-video-mp3-pdf",
		 "2022/01/bundle-sbs-pregnancy-part-2-en.jpg"
		],
		["Syndrome (VIDEO, MP3 + PDF)",
		 "syndrome-video-mp3-pdf",
		 "2022/01/bundle-sbs-syndrome-en-1.jpg"
		],
		["Prostate & Uterus (VIDEO, MP3 + PDF)",
		 "prostate-uterus-video-mp3-pdf",
		 "2022/01/bundle-sbs-uterus-prostate-en.jpg"
		],
		["LIVE MONTHLY GHK FORUM 6 Months Subscription",
		 "live-monthly-ghk-forum-6-months-subscription",
		 "2022/01/live-monthly-ghk-forum.jpg"
		],
		["LIVE MONTHLY GHK FORUM 1 Month Subscription",
		 "live-monthly-ghk-forum-1-month-subscription",
		 "2022/01/live-monthly-ghk-forum.jpg"
		],
		["Diabetes and Pancreatic Cancer (VIDEO, MP3 + PDF)",
		 "diabetes-pancreatic-cancer-bundle",
		 "2022/02/bundle-sbs-diabetes-pancreatic-cancer-en.jpg"
		]
]),

//-------------------------------------  endnotes

 	endnote: new Endnote( [
["https://www.simplypsychology.org/cognitive-dissonance.html",
"Psychology Articles for Students<br>Cognitive Dissonance"],

["https://www.who.int/health_financing/documents/health-expenditure-report-2019.pdf?ua=1",
"World Health Organization<br>Healthcare Costs"],

["http://statisticstimes.com/economy/countries-by-projected-gdp.php",
"Statistics Times<br>Global GDP Data"],

["http://www.electroherbalism.com/Naturopathy/Regimens/Antiparasitic_Regimen.htm",
"Alternative Health<br>Antiparasitic Protocol"],

["https://en.wikipedia.org/wiki/Embryology",
"Embryology"],

["https://www.scientificamerican.com/article/changing-our-dna-through-mind-control/",
"Scientific American<br>Science and Technology Magazine<br>Changing DNA With The Mind"],

["https://en.wikipedia.org/wiki/Rudolf_Virchow",
"Rudolf Virchow"],

["http://www.whale.to/v/pasteur.html",
"Alternative Views Source<br>Louis Pasteur"],

["http://dreamwellnesspacificbeach.com/immune-function-masha-dasha/",
"Alternative Health Provider<br>Masha & Dasha<br>-- SEE ARCHIVE --"],

["http://www.whale.to/a/lanka_h.html",
"Alternative Views Source<br>Stefan Lanka"], // 10

["http://truthseeker.se/measles-virus-disproved-in-bombshell-german-court-ruling/",
"Alternative Views Source<br>Measles Virus Court Case"],

["https://www.cdc.gov/vaccines/parents/downloads/parent-ver-sch-0-6yrs.pdf",
"US Federal Government<br>Vaccine Schedule"],

["https://www.hrsa.gov/vaccinecompensation/data/vicpmonthlyreporttemplate5_1_17.pdf",
"US Federal Government<br>National Vaccine Injury Compensation Program"],

["https://www.cdc.gov/vaccines/imz-managers/laws/state-reqs.html",
"US Federal Government<br>State Vaccination Requirements"],

["https://www.westonaprice.org/health-topics/environmental-toxins/pesticides-and-polio-a-critique-of-scientific-literature/",
"Weston A. Price Foundation<br>Pesticides & Polio"],

["http://www.whale.to/vaccine/measles_virus.html",
"Alternative Views Source<br>Measles Isolation For Vaccine"],

["https://www.cdc.gov/measles/lab-tools/vero-slam.html",
"US Federal Government<br>Measles Vaccine Recipe<br>-- SEE ARCHIVE --"],

["http://www.who.int/ihr/elibrary/manual_diagn_lab_mea_rub_en.pdf",
"World Health Organization<br>Measles Lab Diagnosis<br>-- SEE ARCHIVE --"],

["http://www.rifevideos.com",
"Royal Rife Videos<br>Rife Machine History"],

["http://www.ssqq.com/stories/cancerfight05.htm",
"Blog<br>Morris Fishbein"], // 20

["http://customers.hbci.com/~wenonah/new/somatid.htm",
"Blog<br>The Persecution and Trial of Gaston Naessens<br>-- SEE ARCHIVE --"],

["The Tao of Health, Sex & Longevity, page 392<br>Daniel P. Reid<br>SBN:0-671-64811-X",
""],

["The Persecution and Trial of Gaston Naessens, page 5<br>Christopher Bird<br>ISBN: 0-915811-30-8",
""],

["https://www.cancer.gov/publications/dictionaries/cancer-terms?cdrid=454743",
"US Federal Government<br>National Cancer Institute"],

["http://naturalhealthperspective.com/tutorials/allopathy.html",
"Natural Health Perspective<br>History Of Allopathy"],

["http://www.who.int/mediacentre/factsheets/fs310/en/index1.html",
"World Health Organization<br>Top 10 Causes Of Death<br>-- SEE ARCHIVE --"],

["https://www.sacredlotus.com/go/foundations-chinese-medicine/get/yin-yang",
"Traditional Chinese Medicine<br>Yin & Yang"],

["http://www.eattasteheal.com/ayurveda101/eth_bodytypes.htm",
"Ayurvedic Guidebook and Cookbook<br>The 3 Doshas<br>-- SEE ARCHIVE --"],

["http://www.homeoint.org/morrell/british/royalty.htm",
"Homeopathic Association<br>Homeopathy & Royalty"],

["http://www.britishhomeopathic.org/evidence/the-evidence-for-homeopathy/",
"British Homeopathic Association<br>Evidence For Homeopathy"], //30

["http://www.npr.org/sections/health-shots/2016/05/03/476636183/death-certificates-undercount-toll-of-medical-errors",
"National Public Radio<br>Medical Errors"],

["https://en.wikipedia.org/wiki/List_of_forms_of_alternative_medicine",
"List Of Alternative Medical Models"],

["https://www.acatoday.org/Patients/Why-Choose-Chiropractic/What-is-Chiropractic",
"American Chiropractic Association<br>What Is Chiropractic?<br>-- SEE ARCHIVE --"],

["http://www.naturopathic.org/content.asp?contentid=59",
"The American Association of Naturopathic Physicians<br>What Is Naturopathic Medicine?<br>-- SEE ARCHIVE --"],

["http://www.watercure.com/",
"Website of Fereydoon Batmanghelidj, M.D."],

["http://www.newmedicine.ca/overview.php",
"Ilsedora Laker<br>What is GNM?"],

["http://www.germannewmedicine.ca/documents/Madrid-2005-en.PDF",
"Caroline Markolin<br>5 Biological Laws Of German New Medicine<br>-- SEE ARCHIVE --"],

["http://www.newmedicine.ca/bio.php",
"Ilsedora Laker<br>Biography of Dr. Ryke Geerd Hamer"],

["http://learninggnm.com/SBS/extimages/p_Siemens_Doc.jpg",
"Caroline Markolin<br>Siemens Letter About CT Artifacts"],

["http://www.rightleftrightwrong.com/brain.html",
"Handedness and the Brain"], // 40

["http://www.gnmonlineseminars.com/index.php/a-day-in-the-life/101-why-is-laterality-important.html",
"Ilsedora Laker's Blog<br>Why Is Laterality Important<br>-- SEE ARCHIVE --"],

["https://www.compassionate-technologies.org/sunday-weeklies/01-01-1-trends-in-drug-design",
"The Myths and Realities of Drug Design<br>-- SEE ARCHIVE --"],

["https://www.washingtonpost.com/news/wonk/wp/2015/07/23/one-big-myth-about-medicine-we-know-how-drugs-work/?utm_term=.376e65561cab",
"Washington Post Newspaper<br>Myth: We Know How Drugs Work"],

["http://www.gnmonlineseminars.com/index.php/german-new-medicine/126-how-remedies-really-work.html",
"Ilsedora Laker's Blog<br>How Remedies Really Work"],

["http://www.naturalmedicinejournal.com/journal/2010-06/role-cortisol-sleep",
"Natural Medicine Journal<br>The Role Of Cortisol In Sleep"],

["https://en.wikipedia.org/wiki/Miasma_theory",
"Miasma Theory"],

["https://en.wikipedia.org/wiki/Germ_theory_of_disease",
"Germ Theory"],

["http://catstcmnotes.com/pages/Clinic/Diagnosis/Four%20Level%20Theory.html",
"Resource for Students of Chinese Medicine<br>The Four Levels<br>--SEE ARCHIVE --"],

["http://learninggnm.com/SBS/documents/lungs.html#Bronchia_Mucosa_PCL_Pneumonia",
"Caroline Markolin<br>GNM Explanation Of Spanish Flu"],

["https://foodfreedom.wordpress.com/2011/07/09/bayer-and-death-1918-and-aspirin/",
"Food Freedom<br>Wordpress Blog<br>Bayer and Death: 1918 and Aspirin"], // 50

["https://www.motherjones.com/food/2015/05/ongoing-bird-flu-crisis-stumps-experts/",
"Reader-Supported News<br>Bird Flu Is Slamming Factory Farms"],

["https://www.channel4.com/press/news/new-findings-rewrite-story-black-death-britain",
"British Television Channel Website<br>New Findings Rewrite Story Of Black Death In Britain<br>--SEE ARCHIVE --"],

["http://www.sciencemuseum.org.uk/broughttolife/themes/publichealth/blackdeath",
"History of Medicine Website<br>The Black Death And Early Public Health Measures<br>--SEE ARCHIVE --"],

["http://www.whale.to/b/rappoport1.html",
"Alternative Views Source<br>Jon Rappoport<br>The Massive Fraud Behind HIV Tests"],

["https://www.hiv.gov/hiv-basics/overview/about-hiv-and-aids/symptoms-of-hiv",
"US Federal Government<br>How Can You Tell If You Have HIV?"],

["Scientific Chart of Germanic New Medicine, page 29<br>Dr Ryke Geerd Hamer<br>ISBN: 978-84-96127-29-6",
""],

["https://blog.nomorefakenews.com/2014/08/05/ebola-the-us-diagnostic-test-is-utterly-ureliable/",
"Jon Rappoport's Blog<br>Ebola: The US diagnostic Test Is Utterly Unreliable "],

["https://www.liberianobserver.com/news/security/breaking-formaldeyde-in-water-allegedly-causing-ebola-like-symptoms/",
"Newspaper Website<br>Formaldeyde in Water Allegedly Causing Ebola-Like Symptoms<br>--SEE ARCHIVE --"],

["http://www.livescience.com/42430-placebo-effect-half-of-drug-efficacy.html",
"News and Analysis of Nature and Technology<br>Placebo Effect May Account for Half of Drug's Efficacy"],

["http://www.aafa.org/page/allergies.aspx",
"Asthma and Allergy Foundation of America<br>Allergies"], // 60

["https://www.charitynavigator.org/index.cfm?bay=search.summary&orgid=6716",
" Asthma and Allergy Foundation of America<br>Charity Rating"],

["http://www.aaaai.org/about-aaaai/history",
"American Academy of Allergy Asthma & Immunology<br>Historical Perspective<br>--SEE ARCHIVE --"],

["http://www.berkeleywellness.com/self-care/preventive-care/article/allergies-and-allergy-tests",
"University of California, Berkeley<br>Allergies and Allergy Tests"],

["https://www.peanutsusa.com/about-peanuts/the-peanut-industry3/9-peanut-types-and-production.html",
"American Peanut Council<br>Peanut Types And Production "],

["https://www.naet.com/about/faq",
"Nambudripad's Allergy Elimination Techniques<br>Frequently Asked Questions About NAET"],

["https://clinicaltrials.gov/ct2/show/record/NCT00328731",
"US Federal Government Clinical Trials Library<br>Milk Allergy Elimination Through NAET"],

["http://www.consumerreports.org/drug-prices/epipen-alternative-that-costs-just-10-dollars/",
"The EpiPen Alternative That Costs Just $10"],

["http://www.arthritis.org/about-arthritis/understanding-arthritis/what-is-arthritis.php",
"Arthritis Foundation<br>What Is Arthritis?"],

["http://www.arthritis.org/Documents/Sections/About-Us/2015-Combined-Statements.pdf",
"Arthritis Foundation<br>2015 Financials<br>-- SEE ARCHIVE --"],

["https://cdn.nof.org/wp-content/uploads/2017/05/NOF-Issued-Financial-Statements-December-2016-PDF.pdf",
"National Osteoporosis Foundation 2016 Financials"], // 70

["https://www.nof.org/patients/what-is-osteoporosis/",
"National Osteoporosis Foundation<br>What is Osteoporosis and What Causes It?"],

["http://www.mayoclinic.org/diseases-conditions/osteoporosis/symptoms-causes/dxc-20207860",
"Mayo Clinic Hospital Network<br>Osteoporosis, Symptoms, Causes"],

["http://www.ada.org/en/public-programs/action-for-dental-health",
"American Dental Association<br>Action For Dental Health"],

["http://www.drbicuspid.com/index.aspx?sec=ser&sub=def&pag=dis&ItemID=321132",
"Dental News<br>Dental Spending Projected To Grow To $183B By 2025"],

["http://orthoinfo.aaos.org/topic.cfm?topic=a00127",
"American Academy of Orthopaedic Surgeons<br>Healthy Bones At Every Age"],

["http://www.cwhn.ca/en/node/39499",
"Canadian Women’s Health Network<br>The Myth Of Osteoporosis<br>--SEE ARCHIVE --"],

["http://www.webmd.com/osteoporosis/features/male-men#1",
"Health News For The Public<br>Male Osteoporosis: Bone Mass Matters"],

["https://en.wikipedia.org/wiki/Osteoporosis",
"Osteoporosis"],

["http://www.curetoothdecay.com/Tooth_Decay/prevalence_tooth_decay.htm",
"Cure Tooth Decay Book Companion Website<br>Prevalence Of Tooth Decay"],

["http://www.ada.org/en/public-programs/advocating-for-the-public/fluoride-and-fluoridation",
"American Dental Association<br>Fluoride in Water"], // 80

["http://fluoridealert.org/researchers/fda/drug/",
"Fluoride Toxicity Awareness<br>Nutrient Or Drug?"],

["https://www.des.nh.gov/organization/commissioner/pip/factsheets/ard/documents/ard-ehp-14.pdf",
"New Hampshire Department of Environmental Services<br>Fluoride: Health Information Summary<br>--SEE ARCHIVE --"],

["http://fluoridealert.org/issues/dental-products/toothpastes/",
"Fluoride Toxicity Awareness<br>Toothpastes"],

["https://www.tourette.org/about-tourette/overview/what-is-tourette/#1461071652714-d94e3399-9295",
"Tourette Association of America<br>What Is Tourette"],

["https://www.youtube.com/watch?v=TVIM4qvTzfI",
"Dr. Brendan C. Stack Video<br>Tourette's Syndrome Therapy"],

["https://www.westonaprice.org/health-topics/nutrition-greats/weston-a-price-dds/",
"Weston A. Price Foundation<br>Weston A. Price, DDS"],

["https://www.westonaprice.org/health-topics/vegetarianism-and-plant-foods/living-with-phytic-acid/",
"Weston A. Price Foundation<br>Living With Phytic Acid"],

["https://www.census.gov/data/tables/2016/demo/fertility/women-fertility.html",
"United States Census Bureau<br>Fertility Of Women In The United States: 2016"],

["https://www.alkaway.com.au/learning-centre/alkaline-diet-and-health/how-to-test-your-bodys-ph-saliva-urine/",
"Alkaway Australia<br>Water Treatment Products<br>How To Use pH Test Strips<br>--SEE ARCHIVE --"],

["http://www.who.int/oral_health/publications/factsheet/en/",
"World Health Organization<br>Oral Health<br>-- SEE ARCHIVE --"], // 90

["https://www.heart.org/idc/groups/ahamah-public/@wcm/@sop/@smd/documents/downloadable/ucm_470704.pdf",
"American Heart Association<br>Heart Disease And Stroke Statistics – At-A-Glance"],

["http://hdsa.org",
"Huntington's Disease Society of America"],

["http://hdsa.org/wp-content/uploads/2017/05/HDSA-990-Return-2016.pdf",
"Huntington's Disease Society of America<br>2016 Financials"],

["http://blogs.plos.org/dnascience/2015/05/28/can-we-cure-huntingtons-disease/",
"Can We Cure Huntington’s Disease?"],

["http://www.alz.org/about_us_about_us_.asp",
"Alzheimer's Association"],

["http://www.alz.org/documents_custom/fy16_audited_financial_statements.pdf",
"Alzheimer's Association<br>2016 Financials<br>-- SEE ARCHIVE --"],

["https://www.fi.edu/heart/blood-vessels",
"The Franklin Institute<br>Science Education and Development Center<br>Blood Vessels"],

["https://www.ncbi.nlm.nih.gov/books/NBK53086/",
"US Federal Government<br>National Center for Biotechnology Information<br>The Arteries"],

["https://en.wikipedia.org/wiki/Circle_of_Willis",
"Circle Of Willis"],

["http://www.stroke.org/understand-stroke/what-stroke/hemorrhagic-stroke",
"National Stroke Association<br>-- SEE ARCHIVE --"], // 100 verified to here

["https://hdsa.org/what-is-hd/history-and-genetics-of-huntingtons-disease/",
"Huntington's Disease Society of America<br>History and Genetics of Huntington's Disease"],

["https://www.whatisepigenetics.com/fundamentals/",
"What is Epigenetics<br>Fundamentals "],

["http://chdifoundation.org",
"CHDI Foundation<br>Huntington’s Disease Research Organization"],

["http://www.dementia.com/about.html",
"About Dementia"],

["https://www.alz.org/what-is-dementia.asp",
"Alzheimer's Association<br>What Is Dementia?"],

["https://www.cbsnews.com/news/alzheimers-rates-expected-to-triple-by-2050-because-of-aging-baby-boomers/",
"News Broadcasting Service<br>Alzheimer's rates expected to triple by 2050"],

["https://www.qcs.co.uk/dehydration-and-dementia/",
"Quality Compliance Systems<br>Dehydration and Dementia"],

["http://migraineresearchfoundation.org/about-migraine/",
"Migraine Research Foundation"],

["https://www.medicinenet.com/11_signs_and_symptoms_of_stroke/article.htm",
"Healthcare Media Publishing Company<br>14 Stroke Early Warning Signs and Symptoms"],

["http://braintumor.org/brain-tumor-information/brain-tumor-facts/",
"National Brain Tumor Society<br>Quick Brain Tumor Facts"], // 110

["http://health.costhelper.com/brain-tumor.html",
"Consumer Information Service<br>How Much Does Brain Tumor Treatment Cost?"],

["http://www.ajmc.com/journals/supplement/2005/2005-06-vol11-n2suppl/jun05-2069ps62-s67/",
"American Journal of Managed Care<br>The Cost of Migraine and Its Treatment"],

["https://www.lbda.org/content/cost-dementia-tops-157-billion-annually-united-states",
"Lewy Body Dementia Association<br>Cost of Dementia Tops $157 Billion Annually in the United States<br>-- SEE ARCHIVE --"],

["https://www.cdc.gov/stroke/facts.htm",
"US Federal Government<br>Stroke Statistics"],

["http://www.cancer.org/index",
"American Cancer Society"],

["https://www.cancer.org/about-us/what-we-do.html",
"American Cancer Society<br>What We Do"],

["https://www.cancer.org/content/dam/cancer-org/online-documents/en/pdf/policies/combined-financials-2015.pdf",
"American Cancer Society<br>2015 Finanacials"],

["https://seer.cancer.gov/statfacts/html/all.html",
"US Federal Government<br>National Cancer Institute<br>Cancer Statistics"],

["http://www.cancerresearchuk.org/about-cancer/what-is-cancer/why-some-cancers-come-back",
"Cancer Research UK<br>Why some cancers come back"],

["https://www.cancertutor.com/deathbydoctoring4//",
"Alternative Cancer Protocols<br>Death By Doctoring"], // 120

["http://www.cancercenter.com",
"Cancer Treatment Centers of America<br>Cancer Hospital Network"],

["http://www.cancercenter.com/lung-cancer/statistics/tab/lung-cancer-NSCLC-survival-statistics/",
"Cancer Treatment Centers of America<br>Lung cancer survival rates and results"],

["https://www.cancer.org/cancer/ovarian-cancer/causes-risks-prevention/what-causes.html",
"American Cancer Society<br>What Causes Ovarian Cancer?"],

["https://www.cancer.org/cancer/non-small-cell-lung-cancer/causes-risks-prevention/what-causes.html",
"American Cancer Society<br>What Causes Lung Cancer?"],

["https://www.cancer.org/cancer/liver-cancer/causes-risks-prevention/what-causes.html",
"American Cancer Society<br>What Causes Liver Cancer?"],

["https://www.cancer.org/cancer/bone-cancer/causes-risks-prevention/what-causes.html",
"American Cancer Society<br>What Causes Bone Cancer?"],

["https://www.cancer.org/cancer/brain-spinal-cord-tumors-adults/causes-risks-prevention/what-causes.html",
"American Cancer Society<br>What Causes Brain and Spinal Cord Tumors in Adults?"],

["https://www.cancer.org/cancer/colon-rectal-cancer/causes-risks-prevention/what-causes.html",
"American Cancer Society<br>What Causes Colorectal Cancer?"],

["https://www.cancer.org/cancer/stomach-cancer/causes-risks-prevention/what-causes.html",
"American Cancer Society<br>What Causes Stomach Cancer?"],

["https://www.cancer.org/cancer/pancreatic-cancer/causes-risks-prevention/what-causes.html",
"American Cancer Society<br>What Causes Pancreatic Cancer?"], // 130

["https://www.cancer.org/cancer/breast-cancer/risk-and-prevention.html",
"American Cancer Society<br>Breast Cancer Risk and Prevention"],

["https://www.cancer.org/cancer/melanoma-skin-cancer/causes-risks-prevention/what-causes.html",
"American Cancer Society<br>What Causes Melanoma Skin Cancer?"],

["https://www.cancer.org/cancer/testicular-cancer/causes-risks-prevention/what-causes.html",
"American Cancer Society<br>What Causes Testicular Cancer?"],

["https://www.cancer.org/cancer/leukemia-in-children/causes-risks-prevention/what-causes.html",
"American Cancer Society<br>What Causes Childhood Leukemia?"],

["https://www.cancer.org/cancer/acute-lymphocytic-leukemia/causes-risks-prevention/what-causes.html",
"American Cancer Society<br>What Causes Acute Lymphocytic Leukemia (ALL)?"],

["https://www.cancer.org/cancer/oral-cavity-and-oropharyngeal-cancer/causes-risks-prevention/what-causes.html",
"American Cancer Society<br>What Causes Oral Cavity and Oropharyngeal Cancers?"],

["https://www.rxlist.com/cerubidine-drug.htm#warnings_precautions",
"Online Pharmaceutical Resource<br>Cerubidine"],

["https://www.cancer.net/cancer-types/leukemia-acute-myeloid-aml/treatment-options",
"American Society of Clinical Oncology<br>Patient Information Website<br>Leukemia - Acute Myeloid - AML: Treatment Options"],

["https://www.cancer.org/cancer/bone-cancer/about/what-is-bone-cancer.html",
"American Cancer Society<br>What Is Bone Cancer?"],

["https://www.redcrossblood.org/info/tests-routinely-performed-donated-blood",
"American Red Cross<br>What Happens To Donated Blood"], // 140

["https://www.umm.edu/health/medical/reports/articles/brain-tumors-primary",
"University of Maryland Medical Center<br> Primary Brain Tumors<br>-- SEE ARCHIVE --"],

["http://www.knowcancer.com/oncology/angiosarcoma/",
"Cancer Social Network & Resource Hub<br>Angiosarcoma"],

["https://www.sciencedaily.com/releases/2010/06/100601101420.htm",
"Science News<br>Only 5 Percent Of Cancer Research Funds Are Spent On Metastases"],

["http://www.shen-nong.com/eng/exam/specialties_cancertreatment.html",
"Traditional Chinese Medicine Resource<br>TCM Approaches To Cancer Treatment"],

["https://www.thelivingcentre.com/resources/articles/103-resources/articles/ayurvedic-living-nutrition-articles/577-cancer-prevention-an-ayurvedic-herbal-regenerative-approach",
"Eco-Spiritual Educational Sanctuary<br>Cancer Prevention: An Ayurvedic Herbal Regenerative Approach<br>-- SEE ARCHIVE --"],

["https://oncanp.org/what-is-naturopathic-oncology/",
"Oncology Association of Naturopathic Physicians<br>What Is Naturopathic Oncology"],

["https://www.cancer.org/cancer/cancer-basics/what-is-cancer.html",
"American Cancer Society<br>What Is Cancer"],

["https://www.cancer.gov/types/metastatic-cancer",
"US Federal Government<br>National Cancer Institute<br>Metastatic Cancer"],

["http://www.nbcnews.com/id/39102353/ns/health-cancer/t/top-deadliest-cancers-why-theres-no-cure/",
"NBC News Broadcasting Service<br>Top 10 Deadliest Cancers - And Why There's No Cure"],

["https://www.mayoclinic.org/diseases-conditions/liver-cancer/symptoms-causes/syc-20353659",
"Mayo Clinic Hospital Network<br>Liver Cancer - Symptoms, Causes"], // 150

["https://en.wikipedia.org/wiki/Chemotherapy-induced_nausea_and_vomiting",
"Chemotherapy Induced Nausea And Vomiting"],

["http://learninggnm.com/SBS/documents/sbs_index.html",
"Caroline Markolin<br>German New Medicine<br>A-Z Index"],

["https://costprojections.cancer.gov/annual.costs.html",
"US Federal Government<br>National Cancer Institute<br>Annualized Mean Net Costs Of Care Per Patient"],

["http://health.usnews.com/health-news/patient-advice/articles/2015/07/01/oncologists-worry-about-rising-costs-of-cancer-treatment",
"U.S. News & World Report<br>Oncologists Worry About Rising Costs of Cancer Treatment"],

["http://www.germannewmedicine.ca/documents/disease.html",
"Caroline Markolin<br>German New Medicine<br>92% Success Rate"],

["http://learninggnm.com/SBS/documents/verifications.html",
"Caroline Markolin<br>German New Medicine<br>Verifications Of The 5 Biological Laws"],

["http://www.nationalmssociety.org",
"National Multiple Sclerosis Society"],

["http://www.nationalmssociety.org/NationalMSSociety/media/MSNationalFiles/Financials/2015-Full-Annual-Progress-Report.pdf?ext=.pdf",
"National Multiple Sclerosis Society<br>2015 Financials"],

["https://www.michaeljfox.org",
"The Michael J. Fox Foundation for Parkinson's Research"],

["https://www.michaeljfox.org/files/062116_MJFF_AR_LORES.pdf",
"The Michael J. Fox Foundation<br>2015 Annual Report"], // 160

["http://www.alsa.org",
"ALS Association"],

["http://www.alsa.org/assets/pdfs/ALS_AnnualReport_2015_NHC_Review.pdf",
"ALS Association<br>2015 Finanacials"],

["http://www.nationalmssociety.org/What-is-MS/What-Causes-MS",
"National Multiple Sclerosis Society<br>What Causes MS?"],

["http://www.mayoclinic.org/diseases-conditions/multiple-sclerosis/diagnosis-treatment/treatment/txc-201319030",
"Mayo Clinic Hospital Network<br>MS Diagnosis & Treatment"],

["http://www.parkinson.org/understanding-parkinsons/what-is-parkinsons",
"Parkinson's Foundation<br>What Is Parkinson's?"],

["https://www.brevardparkinsonsg.org/about-parkinsons-disease-59.html",
"Parkinson's Support Group of Brevard (Florida)<br>Drug Therapies For Parkinson's Disease?</br>-- SEE ARCHIVE --"],

["https://www.ninds.nih.gov/Disorders/Patient-Caregiver-Education/Fact-Sheets/Amyotrophic-Lateral-Sclerosis-ALS-Fact-Sheet",
"US Federal Government<br>National Institute of Neurological Disorders and Stroke<br>Amyotrophic Lateral Sclerosis (ALS) Fact Sheet"],

["https://www.youtube.com/watch?v=UPr_Eh647hg",
"Video<br>mpala: Motoric Conflict/Motorischer Konflikt – Epileptic Seizure/Epilepsie"],

["http://www.heart.org/HEARTORG/",
"American Heart Association"],

["http://www.heart.org/HEARTORG/General/About-American-Heart_UCM_452487_Article.jsp#About",
"American Heart Association<br>About<br>-- SEE ARCHIVE --"], // 170

["http://www.heart.org/idc/groups/heart-public/@wcm/@cmc/documents/downloadable/ucm_490853.pdf",
"American Heart Association<br>2016-2017 Annual Report"],

["http://www.heart.org/HEARTORG/Conditions/Cholesterol/AboutCholesterol/About-Cholesterol_UCM_001220_Article.jsp#.WZtsF60-Kgw",
"American Heart Association<br>Cholesterol 101"],

["http://nehealthadvisory.com/?p=93",
"New England Health Advisory<br>Blog<br>5 Cholesterol Myths Shattered"],

["https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2430660/",
"US Federal Government<br>National Center for Biotechnology Information<br>Status Of Nutrition Education In Medical Schools"],

["http://www.hearttechnology.com/pauling_therapy.html",
"Tower Laboratories Corporation<br>Linus Pauling Therapy"],

["https://thehumanevolutionblog.com/2014/09/13/why-humans-must-eat-vitamin-c/",
"The Human Evolution Blog<br>Why Humans Must Eat Vitamin C"],

["http://www.heart.org/HEARTORG/Conditions/More/CardiacArrest/Understand-Your-Risk-for-Cardiac-Arrest_UCM_307909_Article.jsp#.WpNDQ79iN90",
"American Heart Association<br>Causes Of Cardiac Arrest"],

["http://www.webmd.com/hypertension-high-blood-pressure/guide/blood-pressure-causes#1",
"Health News for the Public<br>Causes Of High Blood Pressure"],

["https://www.nhlbi.nih.gov/health/health-topics/topics/hvd/causes",
"US Federal Government<br>National Heart, Lung, and Blood Institute<br>Heart Valve Disease"],

["https://rarediseases.org/rare-diseases/wolff-parkinson-white-syndrome/#causes",
"National Organization for Rare Disorders<br>Wolff Parkinson White Syndrome"], // 180

["http://www.naturalbypass.com",
"Vaso Corporation<br>EECP® Therapy Is A Safe, Non-invasive, Outpatient Treatment Option For Chronic Stable Angina"],

["https://www.everydayhealth.com/alternative-health/chelation-therapy-and-heart-disease.aspx",
"Consumer Health Website<br>Can Chelation Therapy Help Heart Disease?"],

["https://www.ncbi.nlm.nih.gov/books/NBK9898/",
"US Federal Government<br>National Center for Biotechnology Information<br>Structure Of The Plasma Membrane"],

["https://www.kidney.org/sites/default/files/nkf_financials_2017.pdf",
"National Kidney Foundation<br>2017 Financials"],

["https://www.kidney.org/category/kidney-disease",
"National Kidney Foundation<br>Kidney Disease"],

["https://www.davita.com/kidney-disease/overview/stages-of-kidney-disease/stage-1-of-chronic-kidney-disease/e/4745",
"DaVita Kidney Care<br>Dialysis Services<br>Stage 1 Of Chronic Kidney Disease"],

["http://catalyst.nejm.org/the-big-business-of-dialysis-care/",
"New England Journal of Medicine<br>The Big Business Of Dialysis Care"],

["https://pharm.ucsf.edu/kidney/need/statistics",
"University Of California, San Francisco<br>Creating A Bio-artificial Kidney As A Permanent Solution To Kidney Failure"],

["Scientific Chart of Germanic New Medicine, page 25<br>Dr. Ryke Geerd Hamer<br>ISBN: 978-84-96127-29-6",
""],

["https://www.liverfoundation.org/wp-content/uploads/2017/07/2016-Financial-Statement.pdf",
"American Liver Foundation<br>2016 Financials"], // 190

["https://pubs.niaaa.nih.gov/publications/alcoholfacts&stats/AlcoholFacts&Stats.pdf",
"US Federal Government<br>National Institute on Alcohol Abuse and Alcoholism<br>Alcohol Facts and Statistics"],

["http://www.liverfoundation.org/abouttheliver/info/hepatitisa/",
"American Liver Foundation<br>Hepatitis A"],

["https://www.hepmag.com/basics/hepatitis-b-basics/hepatitis-b-treatment",
"Hep Magazine<br>Hepatitis B Treatment"],

["http://hepc.liverfoundation.org/taking-action/what-are-my-options-for-treatment/",
"American Liver Foundation<br>Hepatitis C<br>-- SEE ARCHIVE --"],

["http://absoluteantibody.com/antibody-resources/antibody-overview/a-brief-history-of-antibodies/",
"Manufacturer of Recombinant Antibodies<br>A Brief History Of Antibodies"],

["http://www.biobest.co.uk/diagnostics/techniques/elisa-how-does-the-test-work.html",
"Veterinary Virology, Serology and DNA Diagnostics<br>ELISA- How Does The Test Work?<br>-- SEE ARCHIVE --"],

["http://www.journal-of-hepatology.eu/article/S0168-8278(02)00169-1/fulltext",
"Hepatitis A: Detection By Immune Electron Microscopy Of A Virus Like Antigen Associated With Acute Illness"],

["https://www.thermofisher.com/us/en/home/life-science/antibodies/antibodies-learning-center/antibodies-resource-library/antibody-methods/introduction-antibody-production-purification.html",
"Thermo Fisher Scientific Inc.<br>Introduction To Antibody Production And Purification"],

["http://www.rajaha.com/production-of-hepatitis-b-vaccine/",
"StudyRead<br>Assistant Professor Blog<br>Production Of Hepatitis B Vaccine<br>-- SEE ARCHIVE --"],

["http://gallbladderattack.com/gallbladder-disease/",
"Patient Support Website<br>What Is Gallbladder Disease?"], // 200

["http://gallbladderattack.com/causes-of-gallbladder-disease/",
"Patient Support Website<br>Causes of Gallbladder Disease"],

["http://www.pbs.org/newshour/rundown/medicare-will-spend-9-billion-on-hepatitis-c-drugs-this-year/",
"Public Broadcasting<br>Medicare Will Sspend $9 Billion On Hepatitis-C Drugs This Year (2015)"],

["https://www.in-pharmatechnologist.com/Article/2010/01/18/Vaccine-market-worth-52bn-in-2016",
"News Source for Pharmaceutical Technology<br>Vaccine Market Worth $52bn In 2016"],

["http://www.drclark.net/cleanses/advanced/liver-cleanse-page/liver-cleanse-recipe",
"Dr. Clark Informative Center<br>Liver Cleanse<br>-- SEE ARCHIVE --"],

["http://www.lung.org",
"American Lung Association"],

["http://www.lung.org/about-us/financial-statements/",
"American Lung Association<br>Financial Statements"],

["http://www.lung.org/lung-health-and-diseases/lung-disease-lookup/tuberculosis/tuberculosis-symptoms.html",
"American Lung Association<br>Tuberculosis Symptoms and Diagnosis"],

["http://www.who.int/mediacentre/factsheets/fs104/en/",
"World Health Organization<br>Tuberculosis"],

["http://www.lung.org/lung-health-and-diseases/lung-disease-lookup/asthma/asthma-symptoms-causes-risk-factors/what-causes-asthma.html",
"American Lung Association<br>What Causes Asthma?"],

["https://www.livescience.com/3093-smoking-myths-examined.html",
"News and Analysis of Nature and Technology<br>Smoking's Many Myths Examined"], // 210

["https://www.cdc.gov/tobacco/data_statistics/fact_sheets/secondhand_smoke/health_effects/index.htm",
"US Federal Government<br>Centers for Disease Control and Prevention<br>Health Effects of Secondhand Smoke"],

["http://www.yourdoctorsorders.com/2009/01/the-myth-of-second-hand-smoke/",
"Dr. Terry Simpson<br>Cook, Scientist, Author, Surgeon<br>The Myth Of Second Hand Smoke"],

["https://www.nami.org",
"National Alliance on Mental Illness"],

["https://www.nami.org/About-NAMI",
"National Alliance on Mental Illness<br>About NAMI"],

["https://www.nami.org/getattachment/Learn-More/Mental-Health-Public-Policy/Public-Policy-Platform-December-2016-(1).pdf",
"National Alliance on Mental Illness<br>Public Policy Platform"],

["https://www.nami.org/getattachment/About-NAMI/Our-Finances/Annual-Reports/NAMI-16-FS-Final.pdf",
"National Alliance on Mental Illness<br>2016 Financials"],

["https://www.nimh.nih.gov/",
"US Federal Government<br>National Institute of Mental Health"],

["http://www.apa.org/helpcenter/understanding-psychotherapy.aspx",
"American Psychological Association<br>Understanding Psychotherapy And How It Works"],

["http://www.mayoclinic.org/tests-procedures/electroconvulsive-therapy/basics/definition/prc-20014161",
"Mayo Clinic Hospital Network<br>Electroconvulsive Therapy (ECT)"],

["https://www.nami.org/About-NAMI/NAMI-News/Trying-to-Unlock-the-Secrets-of-Schizophrenia",
"National Alliance on Mental Illness<br>Trying To Unlock The Secrets Of Schizophrenia"], // 220

["https://www.nami.org/Learn-More/Mental-Health-Conditions/Autism/Overview",
"National Alliance on Mental Illness<br>Autism"],

["https://www.nami.org/Learn-More/Mental-Health-Conditions/Bipolar-Disorder",
"National Alliance on Mental Illness<br>Bipolar Disorders"],

["https://www.nami.org/Learn-More/Mental-Health-Conditions/Eating-Disorders",
"National Alliance on Mental Illness<br>Eating Disorders"],

["https://www.nami.org/Learn-More/Mental-Health-Conditions/Borderline-Personality-Disorder",
"National Alliance on Mental Illness<br>Borderline Personality Disorder"],

["https://www.nami.org/Learn-More/Mental-Health-Conditions/Obsessive-Compulsive-Disorder",
"National Alliance on Mental Illness<br>Obsessive Compulsive Disorder"],

["https://www.nami.org/Learn-More/Mental-Health-Conditions/ADHD",
"National Alliance on Mental Illness<br>Attention Deficit Hyperactivity Disorder (ADHD)"],

["https://www.nami.org/Learn-More/Mental-Health-Conditions/Anxiety-Disorders",
"National Alliance on Mental Illness<br>Anxiety Disorders"],

["https://www.nami.org/Learn-More/Mental-Health-Conditions/Early-Psychosis-and-Psychosis",
"National Alliance on Mental Illness<br>Early Psychosis and Psychosis"],

["https://en.wikipedia.org/wiki/Psychiatric_medication",
"Psychiatric Medication"],

["http://www.healthline.com/health/alcoholism/basics#overview1",
"Consumer Health Information Website<br>Alcoholism"], // 230

["http://www.wbur.org/radioboston/2014/03/31/12-step-dodes",
"Boston’s NPR News Station<br>Harvard Doctor Debunks 'Bad Science' Behind 12-Step Programs"],

["https://www.drugbank.ca/drugs/DB00822",
"Bioinformatics and Cheminformatics Database<br>Disulfiram"],

["https://www.drugbank.ca/drugs/DB00704",
"Bioinformatics and Cheminformatics Database<br>Naltrexone"],

["https://store.samhsa.gov/shin/content/MS974/MS974.pdf",
"US Federal Government<br>Substance Abuse and Mental Health Services Administration<br>Acamprosate: A New Medication for Alcohol Use Disorders<br>-- SEE ARCHIVE --"],

["http://alcohol-ism.info/articles/alcoholism-german-new-medicine-healer",
"Alcoholism Blog<br>Alcoholism - German New Medicine Healer<br>-- SEE ARCHIVE --"],

["https://www.cchrint.org/2015/09/22/new-study-confirms-cchr-antidepressants-cause-violence/",
"Citizens Commission on Human Rights<br>Mental Health Industry Watchdog<br>Antidepressants Cause Violence"],

["http://www.nybooks.com/articles/2011/07/14/illusions-of-psychiatry/",
"The New York Review of Books<br>The Illusions of Psychiatry"],

["https://www.healthyplace.com/depression/articles/alternative-approaches-to-mental-health-treatment/",
"Consumer Mental Health Website<br>Alternative Approaches To Mental Health Treatment"],

["http://www.diabetes.org/",
"American Diabetes Association"],

["http://main.diabetes.org/dorg/PDFs/Financial/American_Diabetes_Association_2016_Consolidated_Financials.pdf",
"American Diabetes Association<br>2016 Finanacials"], // 240

["https://www.hsph.harvard.edu/news/press-releases/diabetes-cost-825-billion-a-year/",
"Harvard T.H. Chan School of Public Health<br>Cost Of Diabetes Hits 825 Billion Dollars A Year"],

["https://www.cdc.gov/media/releases/2017/p0718-diabetes-report.html",
"US Federal Government<br>Centers for Disease Control and Prevention<br>More Than 100 Million Americans Have Diabetes Or Prediabetes"],

["http://www.diabetesforecast.org/2010/oct/why-me-understanding-the-causes-of-diabetes.html",
"Healthy Living Magazine<br>Why Me? Understanding The Causes Of Diabetes"],

["http://thejdca.org/t1d-donor-survey-cure-research-is-1-priority",
"Juvenile Diabetes Cure Alliance<br>T1D Donor Survey: Cure Research Is #1 Priority"],

["https://asweetlife.org/should-jdrf-and-ada-fund-more-diabetes-cure-research/",
"Diabetic Community Consumer Outreach<br>Should JDRF And ADA Fund More Diabetes Cure Research?"],

["http://www.mayoclinic.org/diseases-conditions/pancreatitis/symptoms-causes/dxc-20252598",
"Mayo Clinic Hospital Network<br>Pancreatitis Symptoms & Causes"],

["http://www.who.int/diabetes/en/",
"World Health Organization<br>Diabetes"],

["https://www.aad.org/",
"American Academy of Dermatology"],

["https://www.aad.org/File%20Library/Top%20navigation/About/American-Academy-of-Dermatology-and-Association-2015-Audited-Financial-Statements.pdf",
"American Academy of Dermatology<br>2015 Financials<br>-- SEE ARCHIVE --"],

["https://en.wikipedia.org/wiki/List_of_cutaneous_conditions",
"List Of Skin Conditions"], // 250

["https://vactruth.com/2012/04/25/change-names-of-diseases/",
"Consumer Vaccine Information<br>Doctors Change Names Of Diseases When Vaccines Do Not Work"],

["http://www.whale.to/v/smallpox1.html",
"Alternative Views Source<br>Smallpox: Setting The Record Straight"],

["http://www.rightdiagnosis.com/m/measles/misdiag.htm",
"Health Information Provider<br>Misdiagnosis Of Measles"],

["https://www.hopkinsmedicine.org/health/healthy-woman/conditions/autoimmune-disease-why-is-my-immune-system-attacking-itself",
"John Hopkins Medicine<br>Autoimmune Disease: Why Is My Immune System Attacking Itself?"],

["http://www.autoimmuneregistry.org/autoimmune-statistics/",
"Autoimmune Illnesses Hub<br>Estimates Of Prevalence For Autoimmune Disease"],

["http://www.medicalnewstoday.com/articles/246960.php",
"Healthcare Publishing Company<br>Autoimmune Disease Rates Increasing"],

["http://abcnews.go.com/Health/story?id=117625&page=1",
"ABC News Broadcasting Service<br>Men Spend $1 Billion Yearly Fighting Baldness"],

["https://www.psoriasis.com/psoriasis-causes",
"Psoriasis Speaks<br>Consumer Health Information<br>What Causes Psoriasis?"],

["https://microbewiki.kenyon.edu/index.php/Smallpox_Virus",
"Microbe Wiki<br>Wiki Resource on Microbes and Microbiology<br>Smallpox Virus"],

["https://www.medicalnewstoday.com/articles/107146.php",
"Healthcare Publishing Company<br>What You Need To Know About Acne"], // 260

["https://www.aad.org/media/news-releases/burden-of-skin-disease",
"American Academy of Dermatology<br>Significant Burden of Skin Disease"],

["http://www.who.int/mediacentre/factsheets/fs110/en/",
"World Health Organization<br>Sexually Transmitted Infections (STIs)"],

["http://www.whale.to/a/allopathy_h.html",
"Alternative Views Source<br>The Allopathic Medicine Racket(Medical Mafia, Big Pharma)"],

["http://drfarrahcancercenter.com/would-your-oncologist-take-chemo/#",
"Dr. Farrah Agustin-Bunch Natural Medical Center<br>Would Your Oncologist Take Chemo?"],

["http://www.philanthropyroundtable.org/almanac/statistics/",
"Charitable Donor Network<br>Important Numbers In American Philanthropy"],

["http://www.whale.to/a/persecuted_doc_h.html",
"Alternative Views Source<br>Persecuted (& Murdered) Doctors, Health Professionals"],

["https://www.zerohedge.com/news/2013-03-11/who-spends-most-dollars-lobbying-washington-dc",
"Financial, Economic And Political Information<br>Who Spends The Most Dollars Lobbying Washington, DC?"],

["https://articles.mercola.com/sites/articles/archive/2008/04/12/the-terrifying-side-effects-of-prescription-drugs.aspx",
"Dr. Mercola<br>Consumer Health<br>The Terrifying Side Effects Of Prescription Drugs"],

["https://medicalkidnap.com/2017/08/08/vaccine-extremist-pediatricians-want-child-protective-services-to-remove-children-from-parents-who-object-to-vaccines/",
"Health Impact News<br>Vaccine Extremist Pediatricians Want CPS to Remove Children from Parents"],

["https://resources.ehealthinsurance.com/affordable-care-act/obamacare-premiums-will-officially-unaffordable-many-2018",
"Connecting Millions to Quality Health Insurance<br>Obamacare Premiums Will Be Officially Unaffordable For Many In 2018"], // 270

["https://www.acep.org/news-media-top-banner/emtala/#sm.001x219mn1avgfi711slwpvzu5qw9",
"American College of Emergency Physicians<br>Emergency Medical Treatment and Labor Act<br>-- SEE ARCHIVE --"],

["http://www.natlbankruptcy.com/us-medical-debt-statistics/",
"Consumer Bankrupcy Information<br>10 Statistics About US Medical Debt That Will Shock You"],

["https://health.usnews.com/health-news/health-insurance/articles/2015/03/09/does-your-health-insurance-cover-alternative-medicine",
"U.S. News & World Report<br>Does Your Health Insurance Cover Alternative Medicine?"],

["https://americanliterature.com/author/frederic-bastiat/book/the-law/the-superman-idea",
"Online Books<br>The Law By Frédéric Bastiat"],

["https://gizmodo.com/5851937/steve-jobs-was-ready-for-thermonuclear-war-with-google",
"Technology Blog<br>Steve Jobs Was Ready For 'Thermonuclear War' With Google"],

["https://repeatingislands.com/2011/04/15/a-death-by-skin-cancer-the-bob-marley-story/",
"Caribbean News and Commentary<br>A Death By Skin Cancer? The Bob Marley Story"],

["https://medium.com/@abbymnorman/gene-wilder-was-right-gilda-radner-didnt-have-to-die-and-we-need-to-talk-about-why-she-did-b2797e01db28",
"Writing on a Broad Range of Topics<br>Gilda Radner Didn't Have To Die"],

["http://news.cancerconnect.com/lynn-redgrave-strength-revealed/",
"Educational Content In Oncology<br>Lynn Redgrave: Strength Revealed<br>-- SEE ARCHIVE --"],

["https://en.wikipedia.org/wiki/John_Clark_(actor)",
"John Clark"],

["http://en.chessbase.com/post/bobby-fischer-his-final-weeks",
"All Things Chess<br>Bobby Fischer – His Final Weeks "], // 280

["https://grapevine.is/mag/feature/2005/03/11/the-tragedy-of-bobby-fischer/",
"Reykjavík Grapevine Magazine<br>The Tragedy Of Bobby Fischer"],

["https://www.theguardian.com/uk/2000/nov/15/stevenmorris",
"The Guardian Newspaper<br>The Night George Harrison Thought He Was Dying"],

["https://www.npr.org/2011/11/08/142111804/penn-state-abuse-scandal-a-guide-and-timeline",
"National Public Radio<br>Penn State Abuse Scandal: A Guide And Timeline"],

["http://www.drmirkin.com/histories-and-mysteries/tony-gwynn-mr-padre-dead-at-54.html",
"Dr. Mirkin<br>Sports Medicine<br>Tony Gwynn, Mr. Padre, Dead At 54"],

["https://www.youtube.com/watch?v=XTSdvS1msgo",
"Ray: The Story Of Ray Charles: George's Death (Ray's Brother)"],

["http://learninggnm.com/SBS/documents/genetic_theory.html",
"Caroline Markolin<br>German New Medicine<br>Down Syndrome"],

["https://www.newscientist.com/article/dn1639-fetuses-can-hear-ultrasound-examinations/",
"Science and Technology Magazine<br>Fetuses Can Hear Ultrasound Examinations"],

["http://www.ds-health.com/risk.htm",
"Down Syndrome: Health Issues<br>News and Information for Parents and Professionals<br>Frequency of Down Syndrome Per Maternal Age"],

["http://learninggnm.com/SBS/documents/understanding_genetic_diseases.html",
"Caroline Markolin<br>German New Medicine<br>Understanding 'Genetic Diseases' In The Context Of German New Medicine"],

["https://www.mayoclinic.org/diseases-conditions/sudden-infant-death-syndrome/symptoms-causes/syc-20352800",
"Mayo Clinic Hospital Network<br>Sudden Infant Death Syndrome (SIDS) : Symptoms & Causes"], // 290

["https://www.npr.org/sections/health-shots/2016/09/28/495694559/a-look-at-how-the-revolving-door-spins-from-fda-to-industry",
"National Public Radio<br>A Look At How The Revolving Door Spins From FDA To Industry"],

["https://report.nih.gov/categorical_spending.aspx",
"US Federal Government<br>National Institutes of Health<br>Estimates Of Funding For Various Research, Condition, And Disease Categories"]
])

};
