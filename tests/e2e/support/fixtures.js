const catalogCsv = [
  'Shelf,Book Name,Author,Top 100,Top 100 Rank,Revision,Read,Cover URL,Spine URL,Spine Color,Date Completed',
  '"North Shelf","Alpha Title","Avery Author","Yes",1,1,"Yes","https://assets.test/alpha-cover.svg","https://assets.test/alpha-spine.svg","#123456","12/28/2026"',
  '"North Shelf","Bravo Story","Bryn Author","No",,2,"No",,,,',
  '"South Shelf","Charlie Tale","Avery Author","Yes",2,2,"No",,,,',
  '"South Shelf","Delta Novel","Casey Writer","No",,1,"No",,,,'
].join('\n');

const novelsCsv = [
  'Series,Book #,Book Name,Author,Revision,Read,Cover URL,Spine URL,Spine Color,Date Completed',
  '"Series One",2,"Second Volume","Dana Writer",1,"No",,,,',
  '"Series One",1,"First Volume","Dana Writer",1,"Yes",,,,"12/28/2026"',
  '"Series Two",1,"Standalone Start","Ellis Writer",2,"No",,,,'
].join('\n');

module.exports = { catalogCsv, novelsCsv };
