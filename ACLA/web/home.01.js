//-------------------------------------  home page

var acla = {
	menuHTML:
		"<section class=ACLAmenuItem id=ACLAACLA title='A Critical Look At book series' onclick=clickMenu(this.id)><img src='images/HAMER.1/icons/acla.png'></section>" +
		"<section class=ACLAmenuItem id=ACLAabout title='Who am I and what is this?' onclick=clickMenu(this.id)>about</section>" +
		"<section class=ACLAmenuItem id=ACLAcontact title='email' onclick=clickMenu(this.id)>contact</section>" +
		"<section class=ACLAmenuItem id=ACLAlegal onclick=clickMenu(this.id)>legal</section>",
   booksHTML:
   	"<section class=ACLAbooks>" +
		"<section class=ACLAbook title='support for HAMER edition 1'>" +
		"<img src='images/books/hamer1.png' alt='HAMER.1' onclick=openBook(this) >" +
		"</section>" +
		"</section>",
 	aboutHTML:
 		"<section id=ACLAfooter>" +
		"This website is the companion to my book series:<p>" +
      "<h4>A Critical Look At</h4><p>" +
		"It exists as a convenience for my readers to:<p>" +
		"1. enable you to quickly access endnotes and other URLs alluded to in my books<br>" +
		"2. magnify the book's diagrams<br>" +
		"3. link you to authorized sellers of my books<br>" +
		"4. aggregate third party links relevant to the book's topic<br>" +
		"5. inform you how to contact me<br>" +
		"6. showcase other projects<br>" +
		"7. point you to my social media presence<p>" +
		"My name is Mark Hanley.<br>" +
		"I am a retired software engineer who prefers research " +
		"during my retirement to golf. Every now and then, I " +
		"summarize that research into book form. I created this site " +
		"in support of that effort.<p>" +
		"It is my hope that this website enhances your reading pleasure." +
		"</section>",
	contactHTML:
		"<section id=ACLAfooter>" +
		"I am reachable via the link below<p>" +
		"<a href='mailto:info@acriticallookat.com'>email</a>" +
		"</section>",
	legalHTML:
		"<section id=ACLAfooter>" +
		"This document was last updated on 12 September 2020<p>" +
		"<h4>Privacy Policy</h4><p>" +

		"This website does not collect or keep any user data of any kind. " + 
		"It does not use cookies, or any other form of browser storage. " +
		"It was designed to be used anonymously. Our hosting company does generate " +
		"a raw access log, which contains the IP address of all HTTP requests to this " +
		"server. These logs are archived.<p>" +
		"This policy is valid only for this website (www.acriticallookat.com); " +
		"assume external links will have their own Privacy Policies.<p>" +

		"<h4>Terms And Conditions</h4><p>" +

		"These terms and conditions (\"Terms\", \"Agreement\") are an agreement between " +
		"Mark Hanley (\"Mark Hanley\", \"us\", \"we\" or \"our\") and you " +
		"(\"User\", \"you\" or \"your\"). This Agreement sets forth the general terms and " +
		"conditions of your use of this website and any of its products or services " +
		"(collectively, \"Website\" or \"Services\").<p>" +

		"<h4>Links From This Website</h4><p>" +

		"The main purpose of this website is to provide easy access to other websites, " +
		"which we do not own or control. We are not, directly or indirectly, implying any " +
		"approval, association, sponsorship, endorsement, or affiliation with any linked " +
		"website, unless specifically stated herein. We are not responsible for examining or " +
		"evaluating, and we do not warrant the offerings of, any businesses or individuals " + 
		"or the content of their websites. Therefore, we do not assume any responsibility or " +
		"liability for the actions, products, services, and content of any other third-parties. " +
		"You should carefully review the legal statements and other conditions of use of any " +
		"website which you access through a link from this Website. Your linking to any other " +
		"off-site websites is at your own risk.<p>" +

		"<h4>Links To This Websites</h4><p>" +

		"The structure of this website may change without notice. Links to this website should " +
		"not be misleading nor should the linking text be inappropriate. The use of inline links " +
		"or iframes to the content of this website is not permitted.<p>" +

		"<h4>Prohibited Uses</h4><p>" +

		"In addition to other terms as set forth in the Agreement, you are prohibited from " +
		"using the Website or its Content: (a) for any unlawful purpose; (b) to solicit others " +
		"to perform or participate in any unlawful acts; (c) to violate any international, " +
		"federal, provincial or state regulations, rules, laws, or local ordinances; (d) to " +
		"infringe upon or violate our intellectual property rights or the intellectual property " +
		"rights of others; (e) to harass, abuse, insult, harm, defame, slander, disparage, " +
		"intimidate, or discriminate based on gender, sexual orientation, religion, ethnicity, " +
		"race, age, national origin, or disability; (f) to submit false or misleading " +
		"information; (g) to upload or transmit viruses or any other type of malicious code " +
		"that will or may be used in any way that will affect the functionality or operation " +
		"of the Service or of any related website, other websites, or the Internet; (h) to " +
		"collect or track the personal information of others; (i) to spam, phish, pharm, " +
		"pretext, spider, crawl, or scrape; (j) for any obscene or immoral purpose; or (k) " +
		"to interfere with or circumvent the security features of the Service or any related " +
		"website, other websites, or the Internet. We reserve the right to terminate your " +
		"use of the Service or any related website for violating any of the prohibited uses.<p>" +

		"<h4>Intellectual Property Rights</h4><p>" +

		"This Agreement does not transfer to you any intellectual property owned by " +
		"Mark Hanley or third-parties, and all rights, titles, and interests in and to such " +
		"property will remain (as between the parties) solely with Mark Hanley. All trademarks, " +
		"service marks, graphics and logos used in connection with our Website or Services, " +
		"are trademarks or registered trademarks of Mark Hanley or Mark Hanley licensors. " +
		"Other trademarks, service marks, graphics and logos used in connection with our " +
		"Website or Services may be the trademarks of other third-parties. Your use of our " +
		"Website and Services grants you no right or license to reproduce or otherwise use " +
		"any Mark Hanley or third-party trademarks.<p>" +

		"<h4>Disclaimer Of Warranty</h4><p>" +

		"You agree that your use of our Website or Services is solely at your own risk. You " +
		"agree that such Service is provided on an \"as is\" and \"as available\" basis. " +
		"We expressly disclaim all warranties of any kind, whether express or implied, " +
		"including but not limited to the implied warranties of merchantability, fitness for " +
		"a particular purpose and non-infringement. We make no warranty that the Services will " +
		"meet your requirements, or that the Service will be uninterrupted, timely, secure, or " +
		"error-free; nor do we make any warranty as to the results that may be obtained from " +
		"the use of the Service or as to the accuracy or reliability of any information obtained " +
		"through the Service or that defects in the Service will be corrected. You understand " +
		"and agree that any material and/or data downloaded or otherwise obtained through the " +
		"use of Service is done at your own discretion and risk and that you will be solely " +
		"responsible for any damage to your computer system or loss of data that results from " +
		"the download of such material and/or data. We make no warranty regarding any goods or " +
		"services purchased or obtained through the Service or any transactions entered into " +
		"through the Service. No advice or information, whether oral or written, obtained by " +
		"you from us or through the Service shall create any warranty not expressly made herein.<p>" +

		"<h4>Limitation Of Liability</h4><p>" +

		"To the fullest extent permitted by applicable law, in no event will Mark Hanley be " +
		"liable to any person for (a): any indirect, incidental, special, punitive, cover or " + 
		"consequential damages (including, without limitation, damages for lost profits, " +
		"revenue, sales, goodwill, use or content, impact on business, business interruption, " +
		"loss of anticipated savings, loss of business opportunity) however caused, under " +
		"any theory of liability, including, without limitation, contract, tort, warranty, " +
		"breach of statutory duty, negligence or otherwise, even if Mark Hanley has been " +
		"advised as to the possibility of such damages or could have foreseen such damages. " +
		"To the maximum extent permitted by applicable law, the aggregate liability of Mark " +
		"Hanley and its affiliates, officers, employees, agents, suppliers and licensors, " +
		"relating to the services will be limited to an amount greater of one dollar or any " +
		"amounts actually paid in cash by you to Mark Hanley for the prior one month period " +
		"prior to the first event or occurrence giving rise to such liability. The limitations " +
		"and exclusions also apply if this remedy does not fully compensate you for any " +
		"losses or fails of its essential purpose.<p>" +

		"<h4>Indemnification</h4><p>" +

		"You agree to indemnify and hold Mark Hanley harmless from and against any liabilities, " +
		"losses, damages or costs, including reasonable attorneys' fees, incurred in connection " +
		"with or arising from any third-party allegations, claims, actions, disputes, or demands " +
		"asserted against any of them as a result of or relating to your Content, your use of " +
		"the Website or Services or any willful misconduct on your part.<p>" +

		"<h4>Severability</h4><p>" +

		"All rights and restrictions contained in this Agreement may be exercised and shall be " +
		"applicable and binding only to the extent that they do not violate any applicable laws " +
		"and are intended to be limited to the extent necessary so that they will not render this " +
		"Agreement illegal, invalid or unenforceable. If any provision or portion of any " +
		"provision of this Agreement shall be held to be illegal, invalid or unenforceable by " +
		"a court of competent jurisdiction, it is the intention of the parties that the remaining " +
		"provisions or portions thereof shall constitute their agreement with respect to the " +
		"subject matter hereof, and all such remaining provisions or portions thereof shall " +
		"remain in full force and effect.<p>" +

		"<h4>Dispute Resolution</h4><p>" +

		"The formation, interpretation, and performance of this Agreement and any disputes " +
		"arising out of it shall be governed by the substantive and procedural laws of " +
		"Washington, United States without regard to its rules on conflicts or choice of " +
		"law and, to the extent applicable, the laws of United States. The exclusive " +
		"jurisdiction and venue for actions related to the subject matter hereof shall be " +
		"the state and federal courts located in Washington, United States, and you hereby " +
		"submit to the personal jurisdiction of such courts. You hereby waive any right " +
		"to a jury trial in any proceeding arising out of or related to this Agreement. " +
		"The United Nations Convention on Contracts for the International Sale of Goods " +
		"does not apply to this Agreement.<p>" +

		"<h4>Changes And Amendments</h4><p>" +

		"We reserve the right to modify this Agreement or its policies relating to the Website " +
		"or Services at any time, effective upon posting of an updated version of this Agreement " +
		"on the Website. When we do we will revise the updated date at the bottom of this page. " +
		"Continued use of the Website after any such changes shall constitute your " +
		"consent to such changes.<p>" +

		"<h4>Acceptance Of These Terms</h4><p>" +

		"You acknowledge that you have read this Agreement and agree to all its terms and " +
		"conditions. By using the Website or its Services you agree to be bound by this " +
		"Agreement. If you do not agree to abide by the terms of this Agreement, you are " +
		"not authorized to use or access the Website and its Services.<p>" +

		"<h4>Communications</h4><p>" +

		"The entire communication with us is electronic. Every time you send us an email, " +
		"you are going to be communicating with us. You hereby consent to receive communications " +
		"from us. You also agree that all notices, disclosures, agreements and other " +
		"communications we provide to you electronically meet the legal requirements " +
		"that such communications be in writing.<p>" +
		"</section>",
	
	firstPage: "ACLAACLA",
	selectedMenuItem: null,
	
	setRootVars: function() {
		let style = document.body.style;
		style.setProperty('--base-bg-color',      "#444444");
		style.setProperty('--base-text-color',    "#ffffff");
		style.setProperty('--content-bg-color',   "#444444");
		style.setProperty('--content-text-color', "#ffffff");
		style.setProperty('--menu-bg-color',      "#808080");
		style.setProperty('--menu-text-color',    "#ffffff");
		style.setProperty('--hover-bg-color',     "#66ccff");
		style.setProperty('--hover-text-color',   "#000000");
	},
	loadMenu: function(MENU_ELEMENT) {
		MENU_ELEMENT.innerHTML = this.menuHTML;
	},
	loadContent: function(MENU_ELEMENT, CONTENT_ELEMENT) {
		var html;
		var id = MENU_ELEMENT.id;
		switch(id) {
			case "ACLAACLA" :
				html = this.booksHTML;
				break;
			case "ACLAabout" :
				html = this.aboutHTML;
				break;
			case "ACLAcontact" :
				html = this.contactHTML;
				break;
			case "ACLAlegal" :
				html = this.legalHTML;
				break;
		};
		CONTENT_ELEMENT.innerHTML = html;
	},
	clickItem: function(ELEMENT) {
		if(this.selectedMenuItem != null) {
			this.selectedMenuItem.className = "ACLAmenuItem";
		}
		this.selectedMenuItem = ELEMENT;
		this.selectedMenuItem.className = "ACLAactive ACLAmenuItem";
	}
};