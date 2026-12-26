const $=id=>document.getElementById(id);
const groups=[['Roast meats','meat'],['Chops, steaks & other mains','main'],['Fish & seafood','fish'],['Vegetarian mains','veg'],['Vegan mains','vegan'],['Everyday meals & one-pot dishes','everyday'],['Quick complete meals','quick'],['Root vegetables','root'],['Green vegetables','green'],['Sides & accompaniments','side']];
const D={};
function meat(id,name,emoji,rate,extra,temp,rest,tip,options=null,hot=null){D[id]={name,emoji,group:'meat',rate,extra,temp,rest,tip,options,hot,method:'Oven',prep:15}}
meat('beef','Roast beef','🥩',25,0,180,25,'Use a whole intact joint. Season, oil and sear all surfaces; roast on onions. For rolled or tenderised joints use well-done and a safe core temperature. Rest loosely covered.',{'Medium rare':20,'Medium':25,'Well done':30},240);
meat('lamb','Leg of lamb','🍖',20,20,190,20,'Stud with garlic and rosemary. Roast hot for 20 minutes, then reduce temperature. Whole intact cut only for pink meat.',{'Pink / medium':15,'Well done':25},220);
meat('pork','Roast pork','🍖',30,30,180,20,'Score and dry the rind, rub with salt, then roast hot for crisp crackling. Reduce heat after 20 minutes. Cook thoroughly; use a probe.',null,220);
meat('chicken','Roast chicken','🍗',20,20,200,20,'Pat dry, season and rub with butter or oil. Roast unstuffed. Check breast and thickest thigh with a probe; cook thoroughly.');
meat('gammon','Gammon joint','🍖',22.23,20,180,15,'Raw gammon: check pack for soaking. Simmer for roughly half the total time, then remove rind, score fat and roast covered; glaze with honey and mustard near the end.');
meat('turkey','Turkey','🦃',20,0,190,30,'Unstuffed, fully thawed whole bird. Timings vary with size and producer. Use pack instructions and check thickest breast and thigh with a probe.');
function dish(id,name,emoji,group,methods,tip){D[id]={name,emoji,group,methods,tip,prep:group==='main'?10:8}}
dish('lambchop','Lamb chops','🍖','main',{'Pan-fry':[12,0],'Grill':[12,0],'Oven':[22,200]},'Season and oil. Pan-fry over medium-high heat, turning halfway; sear all surfaces. Thicker chops need longer. Rest 5 minutes. Cook thoroughly if not intact.');
dish('porkchop','Pork chops','🍖','main',{'Pan-fry':[15,0],'Grill':[15,0],'Oven':[25,200]},'Season and oil; turn halfway. Adjust for thickness and bone. Probe to a safe core temperature and rest for 5 minutes.');
dish('steak','Beef steak','🥩','main',{'Pan-fry':[8,0],'Grill':[10,0]},'For a roughly 2–3 cm whole intact steak: dry, season, sear all sides in a hot pan, turn halfway and rest 5 minutes. Adjust for thickness and doneness; cook rolled or tenderised meat thoroughly.');
dish('liver','Liver & bacon','🥓','main',{'Pan-fry':[20,0]},'Fry sliced onions until soft. Fry bacon, then flour-dusted liver slices, turning until thoroughly cooked. Return onions and bacon and add gravy. Check liver is cooked through.');
dish('sausages','Sausages','🌭','main',{'Oven':[25,200],'Air fryer':[15,180],'Pan-fry':[20,0]},'Turn regularly; cook thoroughly. Follow pack timings.');
dish('potatoes','Roast potatoes','🥔','root',{'Oven':[50,200,10],'Air fryer':[30,190,10]},'Peel and cut evenly. Parboil 10 minutes, drain and shake to roughen edges. Steam-dry, toss in hot fat or oil carefully and roast, turning halfway.');
dish('mash','Mashed potatoes','🥔','root',{'Boil':[20,0]},'Peel and cut into chunks, boil until tender, drain and mash with warm milk, butter and seasoning.');
dish('carrots','Carrots','🥕','root',{'Oven':[35,200,5],'Steam':[12,0],'Boil':[12,0],'Air fryer':[20,180,5]},'Cut into even batons. For roasting, parboil 5 minutes, drain and steam-dry, toss with olive oil. Add honey for the last 10 minutes, if desired.');
dish('parsnips','Parsnips','🌿','root',{'Oven':[35,200,5],'Air fryer':[22,180,5]},'Peel and quarter lengthways; remove woody centres. Parboil, drain, dry and toss with oil. Add honey near the end; turn halfway.');
dish('swede','Swede','🟠','root',{'Boil':[25,0],'Oven':[40,200]},'Peel, cube and boil until tender; mash with butter and pepper, or toss in oil and roast.');
dish('beetroot','Beetroot','🟣','root',{'Oven':[55,190],'Boil':[45,0]},'Trim, wash and roast wrapped in foil or boil whole until tender. Peel when cool enough to handle.');
dish('sweetpotato','Sweet potatoes','🍠','root',{'Oven':[30,200],'Air fryer':[20,190]},'Cut into chunks, toss with oil and seasoning. Turn halfway.');
dish('broccoli','Broccoli','🥦','green',{'Steam':[7,0],'Boil':[5,0]},'Cut florets evenly; steam over boiling water until bright green and just tender.');
dish('sprouts','Brussels sprouts','🥬','green',{'Steam':[9,0],'Boil':[8,0],'Oven':[25,200]},'Trim bases and remove outer leaves. Halve large sprouts. Steam or roast with olive oil; avoid overcooking.');
dish('beans','Green beans','🫛','green',{'Steam':[7,0],'Boil':[6,0]},'Top and tail. Steam until tender-crisp, then season.');
dish('peas','Peas','🫛','green',{'Boil':[5,0],'Microwave':[5,0]},'Cook frozen peas according to packet. Drain and add butter, mint or pepper.');
dish('cabbage','Savoy cabbage','🥬','green',{'Steam':[8,0],'Boil':[7,0],'Pan-fry':[8,0]},'Shred, removing tough core. Cook until just tender; season.');
dish('kale','Kale','🥬','green',{'Steam':[6,0],'Pan-fry':[6,0]},'Remove tough stalks, wash and shred. Cook briefly with garlic and lemon.');
dish('spinach','Spinach','🌱','green',{'Steam':[3,0],'Pan-fry':[4,0]},'Wash well; wilt briefly and squeeze away excess water.');
dish('cauli','Cauliflower cheese','🧀','side',{'Oven':[45,180]},'Make or use a prepared cauliflower cheese. If making from scratch, steam florets for 5–7 minutes, drain and cover with cheese sauce. Bake until bubbling and golden.');
dish('pigs','Pigs in blankets','🥓','side',{'Air fryer':[25,180],'Oven':[25,180]},'Wrap chipolatas with streaky bacon, space out and turn halfway. Cook thoroughly; check packaging.');
dish('yorkies','Yorkshire puddings','🧁','side',{'Air fryer':[5,180],'Oven':[5,200]},'For ready-made Yorkshires only: heat to packet instructions. For homemade, use a separate recipe and adjust the time and temperature.');
dish('redcabbage','Red cabbage','🟣','side',{'Microwave':[6,0],'Hob':[10,0]},'For prepared red cabbage: cover and reheat according to packet until steaming hot. Stir halfway.');
dish('stuffing','Stuffing','🍞','side',{'Oven':[30,190],'Air fryer':[20,180]},'Prepare stuffing separately from the bird. Roll into balls and cook thoroughly as directed on pack.');
dish('gravy','Gravy','🥣','side',{'Hob':[10,0]},'Use pan juices, stock and flour or gravy granules; simmer and whisk until smooth and piping hot.');
dish('bread','Bread sauce','🥣','side',{'Hob':[10,0]},'For prepared bread sauce, gently warm, stirring regularly; follow the pack.');

// Each recipe has ingredients for two people; adjust the serving quantity above.
const dietLabels={all:'All meals',meat:'Meat & poultry',vegetarian:'Vegetarian',vegan:'Vegan',pescatarian:'Pescatarian'};
const I=(q,u,n)=>[q,u,n];
function recipe(id,name,emoji,group,methods,tip,diet,ingredients,prep=10,rest=0){
 dish(id,name,emoji,group,methods,tip);Object.assign(D[id],{diet,ingredients,prep,rest});
}
recipe('salmon','Lemon & herb salmon','🐟','fish',{'Oven':[18,200],'Air fryer':[12,180],'Pan-fry':[12,0]},'Pat dry and season. Add lemon and dill; bake skin-side down or pan-fry skin-side down first. Cook until opaque and the flesh flakes in the centre.','fish',[I(300,'g','salmon fillets'),I(1,'','lemon'),I(1,'tbsp','olive oil'),I(1,'tbsp','chopped dill')],8);
recipe('cod','Baked cod with tomatoes','🐟','fish',{'Oven':[20,200],'Air fryer':[14,180]},'Place cod over cherry tomatoes and sliced garlic, drizzle with oil and lemon. Bake until the fish is opaque and flakes in the centre.','fish',[I(320,'g','cod fillets'),I(200,'g','cherry tomatoes'),I(2,'','garlic cloves'),I(1,'tbsp','olive oil'),I(.5,'','lemon')]);
recipe('haddock','Haddock & parsley sauce','🐟','fish',{'Hob':[18,0]},'Poach haddock gently in milk for 8–12 minutes until opaque and cooked through. In a second pan melt butter, stir in flour, gradually whisk in the poaching milk and simmer until thickened. Add parsley and serve.','fish',[I(320,'g','haddock fillets'),I(300,'ml','milk'),I(20,'g','butter'),I(20,'g','plain flour'),I(2,'tbsp','parsley')]);
recipe('fishpie','Traditional fish pie','🥧','fish',{'Oven':[35,200]},'Boil potatoes for about 20 minutes; mash. Make sauce with butter, flour and milk, add fish pieces and peas, spoon into a dish, top with mash and bake until bubbling and steaming hot throughout.','fish',[I(350,'g','fish pie mix'),I(500,'g','potatoes'),I(250,'ml','milk'),I(25,'g','butter'),I(25,'g','flour'),I(80,'g','peas')],30);
recipe('prawns','Garlic & lemon prawns','🍤','fish',{'Pan-fry':[8,0]},'Use thawed raw peeled prawns. Heat oil and garlic; cook prawns until pink, firm and opaque throughout, turning once. Finish with lemon and parsley.','fish',[I(250,'g','raw peeled prawns'),I(2,'','garlic cloves'),I(1,'tbsp','olive oil'),I(.5,'','lemon'),I(1,'tbsp','parsley')],8);
recipe('seaBass','Roasted sea bass fillets','🐟','fish',{'Oven':[15,200],'Pan-fry':[10,0]},'Pat fillets dry, season and oil. Bake skin-side up or pan-fry skin-side down first. Check centre is opaque and flakes easily. Serve with lemon.','fish',[I(300,'g','sea bass fillets'),I(1,'tbsp','olive oil'),I(1,'','lemon'),I(1,'tsp','thyme')],8);
recipe('trout','Butter & almond trout','🐟','fish',{'Oven':[18,200],'Pan-fry':[12,0]},'Season fillets and cook with a little butter until opaque and flaky. Toast almonds gently in a separate dry pan and scatter over fish with lemon.','fish',[I(300,'g','trout fillets'),I(20,'g','butter'),I(25,'g','flaked almonds'),I(.5,'','lemon')],8);
recipe('nutroast','Lentil & mushroom nut roast','🌰','vegan',{'Oven':[45,200]},'Soften onion, garlic, mushrooms and carrot in oil, then mix with cooked drained lentils, chopped nuts, breadcrumbs and herbs. Press into a lined loaf tin, bake until firm and hot through; rest before slicing.','vegan',[I(200,'g','cooked lentils'),I(120,'g','mixed nuts'),I(150,'g','mushrooms'),I(1,'','small onion'),I(1,'','carrot'),I(50,'g','breadcrumbs (vegan)'),I(1,'tbsp','olive oil'),I(1,'tsp','mixed herbs')],25,10);
recipe('wellington','Mushroom Wellington','🍄','vegan',{'Oven':[35,200]},'Finely chop mushrooms and onion and fry until moisture has evaporated; cool. Mix with cooked lentils and thyme, wrap in suitable vegan puff pastry, seal, brush with plant milk and bake until golden and hot through.','vegan',[I(300,'g','mushrooms'),I(150,'g','cooked lentils'),I(1,'','small onion'),I(1,'','garlic clove'),I(250,'g','vegan puff pastry'),I(1,'tbsp','plant milk'),I(1,'tsp','thyme')],25,5);
recipe('stuffedsquash','Stuffed butternut squash','🎃','vegan',{'Oven':[55,200]},'Halve and deseed squash; oil and roast cut-side up for 35 minutes. Mix cooked chickpeas, couscous, spinach and spices; spoon into squash for final 20 minutes, until tender and steaming hot.','vegan',[I(1,'','small butternut squash'),I(150,'g','drained chickpeas'),I(100,'g','cooked couscous'),I(60,'g','spinach'),I(1,'tbsp','olive oil'),I(1,'tsp','cumin')],15);
recipe('tofu','Crispy lemon & herb tofu','🌱','vegan',{'Oven':[30,200],'Air fryer':[18,190],'Pan-fry':[15,0]},'Press firm tofu dry and cube. Toss with oil, lemon, garlic, herbs and cornflour. Cook until golden, turning halfway. Serve hot with vegetables.','vegan',[I(300,'g','firm tofu'),I(1,'tbsp','cornflour'),I(1,'tbsp','olive oil'),I(1,'','garlic clove'),I(.5,'','lemon'),I(1,'tsp','mixed herbs')],15);
recipe('lentilpie','Lentil shepherd’s pie','🥧','vegan',{'Oven':[30,200]},'Boil potatoes and mash with plant milk and vegan spread. Sauté onion and carrot; add lentils, tomato and vegetable stock and simmer 15 minutes. Transfer to a dish, top with mash and bake until bubbling.','vegan',[I(500,'g','potatoes'),I(250,'g','cooked lentils'),I(1,'','onion'),I(1,'','carrot'),I(200,'g','chopped tomatoes'),I(100,'ml','vegetable stock'),I(50,'ml','plant milk'),I(15,'g','vegan spread')],30);
recipe('chickpea','Chickpea & spinach curry','🍛','vegan',{'Hob':[25,0]},'Soften onion, garlic and curry powder in oil. Add chickpeas, tomatoes and coconut milk, simmer for 20 minutes, stir in spinach at the end. Serve with rice or naan that suits your diet.','vegan',[I(240,'g','drained chickpeas'),I(200,'g','chopped tomatoes'),I(150,'ml','coconut milk'),I(1,'','onion'),I(2,'','garlic cloves'),I(80,'g','spinach'),I(1,'tbsp','curry powder'),I(1,'tbsp','oil')]);
recipe('beanChilli','Three-bean chilli','🍲','vegan',{'Hob':[30,0]},'Soften onion and pepper in oil, add spices, tomatoes and drained beans. Simmer gently for 25 minutes until thick and hot. Serve with rice or jacket potatoes.','vegan',[I(300,'g','canned mixed beans, drained'),I(400,'g','chopped tomatoes'),I(1,'','small onion'),I(1,'','pepper'),I(1,'tsp','smoked paprika'),I(1,'tsp','chilli powder'),I(1,'tbsp','oil')]);
recipe('halloumi','Halloumi & vegetable traybake','🧀','veg',{'Oven':[35,200]},'Roughly chop peppers, courgette and red onion, coat with oil and roast 20 minutes. Add sliced halloumi for last 15 minutes; check it is golden. Use vegetarian-rennet halloumi.','veg',[I(200,'g','vegetarian halloumi'),I(1,'','red pepper'),I(1,'','courgette'),I(1,'','red onion'),I(1,'tbsp','olive oil'),I(1,'tsp','oregano')],12);
recipe('risotto','Mushroom risotto','🍄','veg',{'Hob':[30,0]},'Soften onion and mushrooms, stir in rice, then gradually add hot vegetable stock, stirring until creamy and tender. Finish with vegetarian hard cheese and butter.','veg',[I(160,'g','risotto rice'),I(200,'g','mushrooms'),I(1,'','small onion'),I(600,'ml','vegetable stock'),I(25,'g','butter'),I(40,'g','vegetarian hard cheese')]);
recipe('quiche','Cheese & onion quiche','🥧','veg',{'Oven':[40,190]},'Line a small tin with shortcrust pastry, blind bake for 15 minutes during prep. Soften onion, whisk eggs with cream, stir in vegetarian cheese, fill case and bake until set and golden.','veg',[I(200,'g','shortcrust pastry'),I(2,'','eggs'),I(150,'ml','cream'),I(100,'g','vegetarian cheddar'),I(1,'','onion')],25,5);
recipe('vegLasagne','Spinach & ricotta lasagne','🍝','veg',{'Oven':[40,190]},'Wilt spinach, drain and mix with ricotta. Layer tomato sauce, lasagne sheets and filling. Top with vegetarian cheese and bake until pasta is tender and centre piping hot.','veg',[I(150,'g','lasagne sheets'),I(200,'g','spinach'),I(200,'g','vegetarian ricotta'),I(300,'g','tomato passata'),I(60,'g','vegetarian mozzarella')],20);
recipe('omelette','Mushroom & cheese omelette','🍳','veg',{'Pan-fry':[10,0]},'Fry mushrooms in oil. Beat eggs with a splash of milk, pour in and cook gently until set. Add vegetarian cheese and fold.','veg',[I(4,'','eggs'),I(150,'g','mushrooms'),I(40,'g','vegetarian cheddar'),I(1,'tbsp','milk'),I(1,'tsp','oil')],5);
recipe('maccheese','Macaroni cheese','🧀','veg',{'Oven':[25,200]},'Boil pasta during preparation. Make a roux with butter and flour, whisk in milk and simmer, stir in vegetarian cheese. Combine with pasta and bake until golden and bubbling.','veg',[I(180,'g','macaroni'),I(25,'g','butter'),I(25,'g','flour'),I(350,'ml','milk'),I(120,'g','vegetarian cheddar')],20);
recipe('chickencasserole','Chicken & vegetable casserole','🍲','everyday',{'Oven':[60,190],'Hob':[45,0]},'Brown chicken pieces, add onion, carrots, stock and herbs. Cover and cook gently until tender and chicken is thoroughly cooked; check with a clean probe.','meat',[I(350,'g','boneless chicken thighs'),I(2,'','carrots'),I(1,'','onion'),I(350,'ml','chicken stock'),I(1,'tbsp','oil'),I(1,'tsp','thyme')],15);
recipe('beefstew','Beef & ale stew','🍲','everyday',{'Oven':[150,160],'Hob':[150,0]},'Brown diced beef in batches, soften onions and carrots, add flour, stock and ale. Cover and simmer gently until meat is fork-tender; check hot throughout.','meat',[I(400,'g','diced stewing beef'),I(2,'','carrots'),I(1,'','onion'),I(200,'ml','beef stock'),I(200,'ml','ale'),I(1,'tbsp','flour'),I(1,'tbsp','oil')],20);
recipe('cottagepie','Cottage pie','🥧','everyday',{'Oven':[30,200]},'Boil potatoes during preparation. Brown mince thoroughly with onion and carrot, add stock and tomato purée and simmer for 15 minutes. Top with mash and bake until piping hot throughout.','meat',[I(350,'g','beef mince'),I(500,'g','potatoes'),I(1,'','carrot'),I(1,'','onion'),I(150,'ml','beef stock'),I(1,'tbsp','tomato purée'),I(25,'g','butter')],35);
recipe('rice','Fluffy basmati rice','🍚','side',{'Boil':[15,0]},'Rinse rice, add to boiling water and follow packet timing. Drain and fluff; serve immediately.','vegan',[I(150,'g','basmati rice'),I(1,'pinch','salt')],3);
recipe('veganYorkies','Vegan Yorkshire puddings (ready-made)','🧁','side',{'Oven':[8,200]},'Use ready-made vegan Yorkshire puddings. Follow the packet timings and temperature; change the default settings to match your product.','vegan',[I(4,'','ready-made vegan Yorkshire puddings')],5);
recipe('veganCauli','Cauliflower with vegan cheese sauce','🥦','side',{'Oven':[25,190]},'Steam florets until just tender during prep. Whisk flour into melted vegan spread, slowly add plant milk, simmer and stir in vegan cheese. Pour over cauliflower and bake until bubbling.','vegan',[I(400,'g','cauliflower'),I(20,'g','plain flour'),I(20,'g','vegan spread'),I(250,'ml','unsweetened plant milk'),I(70,'g','vegan cheese')],15);
// Quick meals use fully cooked or ready-to-eat ingredients where stated.
recipe('beanToast','Beans on toast','🍞','quick',{'Hob':[6,0]},'Heat baked beans in a pan, stirring until steaming hot. Toast bread while beans heat. Spread with vegan spread and spoon over beans.','vegan',[I(400,'g','vegan baked beans'),I(4,'slices','bread (vegan)'),I(15,'g','vegan spread')],4);
recipe('hummusWrap','Hummus & crunchy vegetable wraps','🌯','quick',{'Assemble':[3,0]},'Wash and slice cucumber, pepper and lettuce. Spread hummus on wraps, add vegetables, roll up and serve.','vegan',[I(2,'','vegan tortilla wraps'),I(150,'g','hummus'),I(.5,'','cucumber'),I(1,'','pepper'),I(50,'g','lettuce')],7);
recipe('cheeseToastie','Cheese & tomato toastie','🧀','quick',{'Pan-fry':[7,0]},'Slice tomato thinly. Sandwich vegetarian cheddar and tomato between bread; lightly spread outside with butter. Fry on both sides over medium heat until golden and cheese melts.','veg',[I(4,'slices','bread'),I(100,'g','vegetarian cheddar'),I(1,'','tomato'),I(15,'g','butter')],4);
recipe('mackerelSalad','Smoked mackerel & potato salad','🐟','quick',{'Assemble':[3,0]},'Use ready-to-eat smoked mackerel and ready-cooked chilled baby potatoes within their use-by dates. Cut potatoes and cucumber, flake mackerel, toss with lemon and oil, and serve cold.','fish',[I(180,'g','ready-to-eat smoked mackerel'),I(200,'g','ready-cooked baby potatoes'),I(.5,'','cucumber'),I(50,'g','salad leaves'),I(.5,'','lemon'),I(1,'tbsp','olive oil')],8);
recipe('hamToastie','Ham & cheese toastie','🥪','quick',{'Pan-fry':[7,0]},'Layer ready-to-eat cooked ham and cheddar between bread. Lightly butter outside and fry on both sides until golden and cheese melts.','meat',[I(4,'slices','bread'),I(100,'g','cooked ready-to-eat ham'),I(80,'g','cheddar'),I(15,'g','butter')],4);
recipe('chickenWrap','Chicken & salad wraps','🌯','quick',{'Assemble':[4,0]},'Use ready-to-eat cooked chicken, kept chilled and within its use-by date. Spread wraps with mayonnaise, add chicken and washed salad, roll up and serve.','meat',[I(2,'','tortilla wraps'),I(200,'g','ready-to-eat cooked chicken'),I(60,'g','salad leaves'),I(.5,'','cucumber'),I(2,'tbsp','mayonnaise')],6);
recipe('tomatoPasta','Quick tomato & basil pasta','🍝','quick',{'Hob':[12,0]},'Cook quick-cook pasta according to the packet. Meanwhile heat passata with garlic and oil, simmer and stir until hot. Drain pasta and toss with the sauce and basil.','vegan',[I(180,'g','quick-cook vegan pasta'),I(250,'g','tomato passata'),I(1,'','garlic clove'),I(1,'tbsp','olive oil'),I(1,'handful','basil')],5);
recipe('tunaBean','Tuna & butter bean salad','🐟','quick',{'Assemble':[3,0]},'Drain ready-to-eat canned tuna and butter beans. Rinse beans; toss with washed salad, chopped tomatoes, vinegar and olive oil.','fish',[I(145,'g','canned tuna, drained'),I(240,'g','canned butter beans, drained'),I(150,'g','cherry tomatoes'),I(60,'g','salad leaves'),I(1,'tbsp','olive oil'),I(1,'tsp','wine vinegar')],6);
recipe('hamPeaPasta','Ham & pea pasta','🍝','quick',{'Hob':[12,0]},'Cook quick-cook pasta, adding frozen peas for the final few minutes as the packet directs. Drain, toss with diced ready-to-eat cooked ham and crème fraîche, stir until piping hot and serve.','meat',[I(180,'g','quick-cook pasta'),I(120,'g','ready-to-eat cooked ham'),I(100,'g','frozen peas'),I(80,'g','crème fraîche')],5);
recipe('chickpeaCouscous','Tomato & chickpea couscous','🍲','quick',{'Hob':[14,0]},'Soften diced onion in oil, add drained canned chickpeas, chopped tomatoes and cumin; simmer until piping hot. Prepare couscous with boiling vegetable stock as directed on the packet, then serve together.','vegan',[I(240,'g','drained canned chickpeas'),I(200,'g','chopped tomatoes'),I(120,'g','couscous'),I(1,'','small onion'),I(1,'tsp','cumin'),I(1,'tbsp','olive oil'),I(180,'ml','vegetable stock')],8);
// Ingredients for the original catalogue, suitable base quantities for two people.
// Use plant-based versions where noted so side options remain compatible.
const originals={
beef:[[null,'','beef joint: entered weight'],[1,'tbsp','oil'],[1,'','onion'],[1,'tsp','salt & pepper']],
lamb:[[null,'','leg of lamb: entered weight'],[2,'','garlic cloves'],[1,'tbsp','olive oil'],[2,'sprigs','rosemary']],
pork:[[null,'','pork joint: entered weight'],[1,'tbsp','oil'],[1,'tsp','salt']],
chicken:[[null,'','whole chicken: entered weight'],[1,'tbsp','oil'],[1,'','lemon'],[1,'tsp','mixed herbs']],
gammon:[[null,'','gammon joint: entered weight'],[1,'tbsp','honey'],[1,'tbsp','mustard']],
turkey:[[null,'','turkey: entered weight'],[1,'tbsp','oil'],[1,'tsp','mixed herbs']],
lambchop:[[2,'','lamb chops'],[1,'tbsp','oil'],[1,'tsp','rosemary']],
porkchop:[[2,'','pork chops'],[1,'tbsp','oil'],[1,'pinch','salt & pepper']],
steak:[[2,'','steaks'],[1,'tbsp','oil'],[1,'pinch','salt & pepper']],
liver:[[300,'g','liver'],[4,'rashers','bacon'],[1,'','onion'],[1,'tbsp','plain flour'],[150,'ml','gravy']],
sausages:[[4,'','sausages'],[1,'tsp','oil']],
potatoes:[[500,'g','potatoes'],[2,'tbsp','vegetable oil'],[1,'pinch','salt']],
mash:[[450,'g','potatoes'],[50,'ml','plant milk'],[20,'g','vegan spread']],
carrots:[[300,'g','carrots'],[1,'tbsp','olive oil'],[1,'tsp','maple syrup (optional)']],
parsnips:[[300,'g','parsnips'],[1,'tbsp','olive oil'],[1,'tsp','maple syrup (optional)']],
swede:[[350,'g','swede'],[15,'g','vegan spread'],[1,'pinch','pepper']],
beetroot:[[300,'g','beetroot'],[1,'tsp','olive oil']],
sweetpotato:[[350,'g','sweet potato'],[1,'tbsp','oil']],
broccoli:[[250,'g','broccoli'],[1,'pinch','salt']],
sprouts:[[250,'g','Brussels sprouts'],[1,'tbsp','olive oil']],
beans:[[200,'g','green beans'],[1,'pinch','salt']],
peas:[[200,'g','frozen peas'],[1,'tsp','vegan spread']],
cabbage:[[250,'g','Savoy cabbage'],[1,'tsp','plant-based spread']],
kale:[[200,'g','kale'],[1,'','garlic clove'],[.5,'','lemon']],
spinach:[[200,'g','spinach'],[1,'pinch','salt']],
cauli:[[350,'g','cauliflower'],[20,'g','butter'],[20,'g','flour'],[250,'ml','milk'],[80,'g','vegetarian cheddar']],
pigs:[[6,'','chipolatas'],[6,'rashers','streaky bacon']],
yorkies:[[4,'','ready-made vegetarian Yorkshire puddings']],
redcabbage:[[300,'g','vegan prepared red cabbage']],
stuffing:[[150,'g','vegan stuffing mix'],[1,'tbsp','oil']],
gravy:[[300,'ml','vegetable stock'],[1,'tbsp','flour'],[1,'tbsp','oil']],
bread:[[250,'ml','ready-made vegetarian bread sauce']]
};
for(const [id,ingredients] of Object.entries(originals)){let d=D[id];d.ingredients=ingredients;d.diet=['meat','main'].includes(d.group)||id==='pigs'?'meat':['cauli','yorkies','bread'].includes(id)?'veg':'vegan';}
D.potatoes.tip=D.potatoes.tip.replace('hot fat or oil','hot vegetable oil');
D.mash.tip=D.mash.tip.replace('warm milk, butter','warm plant milk and vegan spread');
for(const id of ['carrots','parsnips'])D[id].tip=D[id].tip.replace(/honey/g,'maple syrup');
D.swede.tip=D.swede.tip.replace('butter','vegan spread');D.peas.tip=D.peas.tip.replace('butter','vegan spread');
D.gravy.tip='Whisk flour into heated oil, gradually add vegetable stock and simmer until smooth and piping hot. Use vegan-labelled stock or gravy granules.';
D.redcabbage.tip+=' Choose a vegan-labelled product without butter or animal fat.';
D.stuffing.tip='Use a vegan-labelled stuffing mix; prepare with oil rather than butter, shape into balls and follow pack instructions.';
D.cauli.tip+=' Use cheese made with vegetarian rennet.';
D.yorkies.tip+=' Check the pack is vegetarian (no animal fat).';
D.bread.tip+=' Check that the product is vegetarian.';
const presets={
 all:['chicken','potatoes','carrots','parsnips','broccoli','gravy'],
 meat:['beef','mash','broccoli','beans','yorkies','gravy'],
 vegetarian:['halloumi','potatoes','carrots','broccoli','peas','gravy'],
 vegan:['nutroast','potatoes','carrots','parsnips','broccoli','gravy'],
 pescatarian:['salmon','potatoes','carrots','broccoli']
};
const fits=(d,diet)=>diet==='all'||(diet==='meat'&&(d.diet==='meat'||['root','green','side'].includes(d.group)))||(diet==='vegetarian'&&['veg','vegan'].includes(d.diet))||(diet==='vegan'&&d.diet==='vegan')||(diet==='pescatarian'&&['fish','veg','vegan'].includes(d.diet));
const ingredientList=(d,serves)=>'<ul class="ingredient-list">'+d.ingredients.map(([q,u,n])=>'<li>'+ (q===null?'':Math.round(q*serves/2*10)/10+' '+(u?u+' ':''))+n+'</li>').join('')+'<li>Season to taste</li></ul>';
const S={
root:['Mixed root vegetable','🥕',[[200,'g carrots'],[200,'g parsnips'],[150,'g potato'],[1,'small onion']],'Peel and dice the roots; add onion, stock and thyme. Blend smooth or use chunky cycle.'],
carrot:['Carrot & coriander','🥕',[[500,'g carrots'],[1,'small onion'],[1,'small potato']],'Dice vegetables, add ground coriander and stock. Stir in fresh coriander after blending.'],
parsnip:['Curried parsnip','🌿',[[500,'g parsnips'],[1,'small onion'],[1,'small potato']],'Peel and dice. Add 1 tsp mild curry powder and stock; finish with a little cream or plant cream if desired.'],
pea:['Pea & mint','🫛',[[400,'g frozen peas'],[1,'small potato'],[1,'small onion']],'Use frozen peas only if the manual permits; otherwise thaw first. Dice potato and onion, add stock, then add mint after blending.'],
leek:['Leek & potato','🥔',[[250,'g leeks'],[300,'g potatoes'],[1,'small onion']],'Wash leeks thoroughly and slice. Peel and dice potato, add stock; finish with pepper and cream or plant cream if desired.'],
squash:['Butternut squash','🎃',[[500,'g squash'],[1,'small onion'],[1,'small carrot']],'Peel, deseed and dice squash; add onion, carrot, stock and a pinch of nutmeg.'],
tomato:['Tomato & basil','🍅',[[400,'g chopped tomatoes'],[1,'small onion'],[1,'small carrot']],'Dice onion and carrot; add tomatoes and stock. Add fresh basil after blending.'],
mushroom:['Mushroom','🍄',[[400,'g mushrooms'],[1,'small onion'],[1,'small potato']],'Clean and slice mushrooms; dice onion and potato. Add stock, thyme and finish with cream or plant cream if desired.'],
cauliflower:['Cauliflower & cheese','🧀',[[450,'g cauliflower'],[1,'small potato'],[1,'small onion']],'Cut cauliflower into small florets, dice potato and onion. Add stock; stir grated cheese in after the cycle.'],
celeriac:['Celeriac & apple','🍏',[[400,'g celeriac'],[1,'small apple'],[1,'small onion']],'Peel and dice celeriac and apple. Add stock and a pinch of thyme.']
};
let localDate=()=>{let d=new Date(),z=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())}
let state={tab:'roast',diet:'all',timeBand:'all',serves:2,selected:[],soup:'root',soupServes:3,soupCycle:25,soupMode:'Smooth',date:localDate(),time:'13:30',oven:'fan',configs:{},done:[]};
try{let s=JSON.parse(localStorage.getItem('roastReadyV1'));if(s)state={...state,...s}}catch(e){}
if(!dietLabels[state.diet])state.diet='all';if(!['all','under15','15to20','21to30','over30'].includes(state.timeBand))state.timeBand='all';state.selected=state.selected.filter(id=>D[id]&&fits(D[id],state.diet));state.serves=Math.min(12,Math.max(1,Number(state.serves)||2));
let armed=false,reported=new Set(),events=[],audioCtx=null,alarmLoop=null;
const save=()=>{try{localStorage.setItem('roastReadyV1',JSON.stringify(state))}catch(e){}};
const cfg=id=>state.configs[id]||(state.configs[id]={weight:1.5,doneness:D[id].options?Object.keys(D[id].options)[D[id].options.Medium?1:D[id].options['Well done']?1:0]:null,method:D[id].methods?Object.keys(D[id].methods)[0]:'Oven',override:'',temp:'',prep:D[id].prep,rest:D[id].rest||(['steak','lambchop','porkchop'].includes(id)?5:0)});
const duration=n=>Math.floor(n/60)?Math.floor(n/60)+'h '+(n%60?n%60+'m':''):n+' min';
const fmt=d=>new Date(d).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',hour12:false});
const dateTxt=d=>new Date(d).toLocaleDateString('en-GB',{day:'numeric',month:'short'});
const target=()=>new Date(state.date+'T'+state.time).getTime();
function info(id){let d=D[id],c=cfg(id),m=c.method,values=d.methods?.[m],rate=d.options?.[c.doneness]||d.rate,base=d.rate?Math.max(d.hot?20:1,Math.ceil(c.weight*2*rate+d.extra)):values[0],time=c.override!==''?Number(c.override):base,temp=c.temp!==''?Number(c.temp):d.rate?d.temp-(state.oven==='fan'?20:0):values[1]-(m==='Oven'&&state.oven==='fan'?20:0);return {time:Math.max(1,time),temp:Math.max(0,temp),par:values?.[2]||0,rate,base,method:m}}
const timeLabels={all:'Any time',under15:'Under 15 min','15to20':'15–20 min','21to30':'21–30 min',over30:'Over 30 min'};
function totalTime(id){let i=info(id),c=cfg(id),warmup=i.method==='Oven'?15:i.method==='Air fryer'?5:0;return Math.ceil(i.time+Number(c.rest||0)+Math.max(Number(c.prep||0)+(i.par?i.par+5:0),warmup));}
function inTime(id,band=state.timeBand){let n=totalTime(id);return band==='all'||(band==='under15'&&n<15)||(band==='15to20'&&n>=15&&n<=20)||(band==='21to30'&&n>20&&n<=30)||(band==='over30'&&n>30);}
const available=id=>fits(D[id],state.diet)&&inTime(id);
const mains=['meat','main','fish','veg','vegan','everyday','quick'];
function suggestTimed(){
  const options=Object.keys(D).filter(id=>mains.includes(D[id].group)&&available(id));
  if(!options.length)return [];
  // A quick complete recipe is a better suggestion than a standalone steak or side.
  options.sort((a,b)=>(D[a].group==='quick'?0:1)-(D[b].group==='quick'?0:1)||totalTime(a)-totalTime(b));
  if(state.timeBand==='over30'){let main=presets[state.diet][0];if(options.includes(main))return presets[state.diet].filter(available);}
  let main=options[0];let sides=['rice','broccoli','beans','peas','spinach','carrots'].filter(id=>fits(D[id],state.diet)&&totalTime(id)<=totalTime(main)&&inTime(id));
  return mains.includes(D[main].group)&&D[main].group!=='quick'&&sides.length?[main,sides[0]]:[main];
}
const selectBtn=(id,name,emoji,on,mins=null)=>'<button class="choice '+(on?'on':'')+'" data-choice="'+id+'" aria-pressed="'+on+'"><span class="emoji">'+emoji+'</span><span class="choice-name">'+name+(mins!==null?'<small>'+mins+' min total</small>':'')+'</span><span class="check">✓</span></button>';
function renderSelections(){
 $('dietChoices').innerHTML=Object.entries(dietLabels).map(([id,name])=>'<button class="diet-box '+(state.diet===id?'on':'')+'" data-diet="'+id+'" aria-pressed="'+(state.diet===id)+'">'+name+'</button>').join('');
 $('timeChoices').innerHTML=Object.entries(timeLabels).map(([id,name])=>'<button class="diet-box '+(state.timeBand===id?'on':'')+'" data-band="'+id+'" aria-pressed="'+(state.timeBand===id)+'">'+name+'</button>').join('');
 $('serves').value=state.serves;$('christmas').hidden=!['all','meat'].includes(state.diet)||state.timeBand!=='all';
 let count=Object.keys(D).filter(available).length, outside=state.selected.filter(id=>!inTime(id)).length;
 $('menuStatus').textContent=count+' matching dishes · '+state.selected.length+' selected'+(outside?' ('+outside+' selected outside current time range)':'')+'.';
 $('clearMeal').disabled=!state.selected.length;
 $('suggestMeal').disabled=state.timeBand!=='all'&&!Object.keys(D).some(id=>mains.includes(D[id].group)&&available(id));
 $('groups').innerHTML=groups.filter(([title,g])=>Object.entries(D).some(([id,d])=>d.group===g&&available(id))).map(([title,g])=>'<section class="group"><h3>'+title+'</h3><div class="choices">'+Object.entries(D).filter(([id,d])=>d.group===g&&available(id)).map(([id,d])=>selectBtn(id,d.name,d.emoji,state.selected.includes(id),totalTime(id))).join('')+'</div></section>').join('')||'<div class="recipe"><p>No dishes match these filters. Try a different time range or dietary preference.</p></div>';
 $('soups').innerHTML=Object.entries(S).map(([id,s])=>selectBtn(id,s[0],s[1],state.soup===id)).join('');
}
const field=(name,html)=>'<div><label>'+name+'</label>'+html+'</div>';
const number=(id,key,val,min,max,step=1,placeholder='')=>'<input type="number" data-id="'+id+'" data-key="'+key+'" value="'+val+'" min="'+min+'" max="'+max+'" step="'+step+'" placeholder="'+placeholder+'" aria-label="'+key+'">';
function select(id,key,val,options){return '<select data-id="'+id+'" data-key="'+key+'" aria-label="'+key+'">'+options.map(x=>'<option '+(x===val?'selected':'')+'>'+x+'</option>').join('')+'</select>'}
function detail(id){let d=D[id],c=cfg(id),i=info(id);return '<article class="recipe"><h3>'+d.emoji+' '+d.name+'</h3><div class="fields">'+(d.rate?field('Weight (kg)',number(id,'weight',c.weight,.1,20,.05)):'')+(d.options?field('Doneness',select(id,'doneness',c.doneness,Object.keys(d.options))):'')+(d.methods?field('Method',select(id,'method',c.method,Object.keys(d.methods))):'')+field('Cook time (min)',number(id,'override',c.override,1,1440,1,i.base))+((i.method==='Oven'||i.method==='Air fryer')?field('Temperature °C',number(id,'temp',c.temp,80,260,5,i.temp)):'')+field('Prep (min)',number(id,'prep',c.prep,0,180))+field(d.rate||['main','fish','veg','vegan'].includes(d.group)?'Rest / finish early (min)':'Finish early (min)',number(id,'rest',c.rest,0,120))+'</div><p class="metric">'+(d.rate?i.rate.toFixed(i.rate%1?1:0)+' min / 500g'+(d.extra?' + '+d.extra+' min':'')+' · ':'')+duration(i.time)+' cooking · '+duration(totalTime(id))+' total'+(i.temp?' · '+i.temp+'°C':'')+(d.hot?' · first 20 min at '+(d.hot-(state.oven==='fan'?20:0))+'°C':'')+(c.rest?' · rest '+c.rest+' min':'')+'</p><details open><summary>Preparation & cooking tips</summary><p>'+d.tip+'</p></details><details open><summary>Ingredients · '+state.serves+' people</summary>'+ingredientList(d,state.serves)+'</details></article>'}
function renderDetails(){if(state.tab==='roast'){$('details').innerHTML=state.selected.length?'<h2>Preparation & timings</h2>'+state.selected.map(detail).join(''):'<div class="recipe"><h3>Choose your first dish</h3><p>Cooking details and a personalised timeline will appear here.</p></div>';return}
let s=S[state.soup];$('details').innerHTML='<article class="recipe"><h3>'+s[1]+' '+s[0]+' soup</h3><div class="fields">'+field('Servings',number('soup','soupServes',state.soupServes,1,8))+field('Cycle (minutes)',number('soup','soupCycle',state.soupCycle,5,90))+field('Programme',select('soup','soupMode',state.soupMode,['Smooth','Chunky']))+'</div><div class="metric">'+state.soupCycle+' min · '+state.soupMode+' cycle</div><h3 style="margin-top:14px">Ingredients</h3><ul>'+s[2].map(([n,t])=>'<li>'+Math.round(n*state.soupServes/3*10)/10+' '+t+'</li>').join('')+'<li>Vegetable stock to the appliance fill line (or chicken stock for non-vegetarian soup)</li><li>Season to taste</li></ul><h3>How to prepare</h3><p>'+s[3]+'</p><p>Use the stated quantities as a guide. Trim and chop to your soup maker’s required size. Never exceed MAX or go below MIN. Make two batches if needed. Use the appliance’s approved programme and cycle, and check soup is piping hot before serving.</p></article>'}
function build(){events=[];let t=target();if(!Number.isFinite(t))return;const add=(id,offset,title,desc)=>events.push({id:id+'-'+offset,time:t-offset*60000,title,desc});let jobs=[];
if(state.tab==='soup'){let n=state.soupCycle;add('soup-prep',n+15,'Prepare soup ingredients','Chop vegetables and add stock to the required fill line.');add('soup-start',n,'Start soup maker',state.soupMode+' programme · '+n+' min');add('soup-serve',0,'Serve soup','Check piping hot; season and garnish.');return}
if(!state.selected.length)return;
for(let id of state.selected){let d=D[id],c=cfg(id),i=info(id),end=c.rest||0,start=end+i.time,prep=start+c.prep+(i.par?i.par+5:0);let temp=i.temp?i.temp+'°C · ':'';if(c.prep>0)add(id+'prep',prep,'Prepare '+d.name.toLowerCase(),c.prep+' min · see preparation tips');
if(i.par){add(id+'par',start+i.par+5,'Parboil '+d.name.toLowerCase(),i.par+' min; drain and steam-dry for 5 min.');}
let hot=d.hot?d.hot-(state.oven==='fan'?20:0):null;
if(id==='gammon'){let half=Math.ceil(i.time/2);add(id+'sim',start,'Simmer gammon',half+' min · check packet');add(id+'roast',end+i.time-half,'Transfer gammon to oven',temp+(i.time-half)+' min · remove rind and score fat');jobs.push({id,name:d.name,from:t-(end+i.time-half)*60000,to:t-end*60000,temp:i.temp,appliance:'Oven'});if(i.time-half>25)add(id+'glaze',end+25,'Glaze gammon','Brush with honey and mustard; roast uncovered.');}
else{let firstTemp=hot?hot+'°C · ':temp;add(id+'cook',start,'Start '+d.name.toLowerCase(),i.method+' · '+firstTemp+duration(i.time));if(hot&&i.time>20)add(id+'lower',start-20,'Reduce oven for '+d.name.toLowerCase(),i.temp+'°C for remaining '+duration(i.time-20));if(['Oven','Air fryer'].includes(i.method)){let from=t-start*60000,to=t-end*60000;if(hot&&i.time>20){jobs.push({id,name:d.name,from,to:from+20*60000,temp:hot,appliance:i.method});jobs.push({id,name:d.name,from:from+20*60000,to,temp:i.temp,appliance:i.method});}else jobs.push({id,name:d.name,from,to,temp:hot||i.temp,appliance:i.method});}}
if(['potatoes','carrots','parsnips','pigs','sweetpotato'].includes(id)&&['Oven','Air fryer'].includes(i.method)&&i.time>15)add(id+'turn',end+Math.round(i.time/2),'Turn '+d.name.toLowerCase(),'Check colour and crispness.');
if(['carrots','parsnips'].includes(id)&&['Oven','Air fryer'].includes(i.method)&&i.time>10)add(id+'honey',end+10,'Optional maple glaze: '+d.name.toLowerCase(),'Toss lightly with maple syrup if desired.');
if(end>0)add(id+'rest',end,d.rate||['main','fish'].includes(d.group)?'Check & rest '+d.name.toLowerCase():'Check & keep warm: '+d.name.toLowerCase(),d.rate||['main','fish'].includes(d.group)?'Check for doneness before removing; rest '+end+' min. If not ready, extend cooking.':'Check readiness; keep safely hot until serving.');
}
for(let ap of ['Oven','Air fryer']){let list=jobs.filter(j=>j.appliance===ap).sort((a,b)=>a.from-b.from);if(list.length){let first=list[0];add('preheat'+ap,Math.round((t-first.from)/60000)+(ap==='Oven'?15:5),'Preheat '+ap.toLowerCase(),first.temp+'°C');for(let j of list){if(!list.some(k=>k!==j&&k.from<j.from&&k.to>j.from)&&j.from!==first.from&&j.id!==first.id){add('set'+j.id,Math.round((t-j.from)/60000),'Set '+ap.toLowerCase()+' for '+j.name.toLowerCase(),j.temp+'°C');}}}}
add('serve',0,'Serve the meal','Check all dishes are ready and meat or fish is safely cooked. Carve, plate and enjoy.');return jobs}
function renderSchedule(){let jobs=build()||[];events.sort((a,b)=>a.time-b.time);let t=target();$('summary').innerHTML=events.length?'<div><small>Start cooking</small><strong>'+fmt(events[0].time)+'</strong><small>'+dateTxt(events[0].time)+'</small></div><div><small>Serve at</small><strong>'+fmt(t)+'</strong><small>'+duration(Math.round((t-events[0].time)/60000))+' total</small></div>':'<div>Select your dishes to build a schedule.</div>';
let warnings=[];for(let a=0;a<jobs.length;a++)for(let b=a+1;b<jobs.length;b++){let x=jobs[a],y=jobs[b];if(x.appliance===y.appliance&&x.id!==y.id&&x.from<y.to&&y.from<x.to&&x.temp!==y.temp)warnings.push(x.name+' and '+y.name+' overlap at different '+x.appliance.toLowerCase()+' temperatures ('+x.temp+'°C / '+y.temp+'°C). Adjust temperatures/timings or use another appliance.');}
if(jobs.some((x,a)=>x.appliance==='Air fryer'&&jobs.slice(a+1).some(y=>y.appliance==='Air fryer'&&x.id!==y.id&&x.from<y.to&&y.from<x.to)))warnings.push('Air fryer dishes overlap. Check basket capacity, or use Finish early to cook in batches.');if(events.length&&events[0].time<Date.now()&&!armed)warnings.push('Some steps are already due. Choose a later serving time or mark preparations you have completed.');
$('warnings').innerHTML=[...new Set(warnings)].map(x=>'<div class="warning">'+x+'</div>').join('');
$('timeline').innerHTML=events.map(e=>'<div class="step '+(state.done.includes(e.id)?'done':'')+(e.time<Date.now()?' overdue':'')+'"><time>'+fmt(e.time)+'</time><div><b>'+e.title+'</b><p>'+e.desc+'</p></div><input type="checkbox" aria-label="Completed: '+e.title+'" data-event="'+e.id+'" '+(state.done.includes(e.id)?'checked':'')+'></div>').join('');
$('arm').disabled=!events.length;$('arm').textContent=armed?'Stop cooking alarms':'Start cooking alarms';tick();save()}
function render(){ $('roastPanel').hidden=state.tab!=='roast';$('soupPanel').hidden=state.tab!=='soup';$('roastTab').classList.toggle('active',state.tab==='roast');$('soupTab').classList.toggle('active',state.tab==='soup');$('heroTitle').textContent=state.tab==='roast'?'Bring everything to the table together.':'Warming soups, ready when you are.';$('heroDesc').textContent=state.tab==='roast'?'Choose your main and sides, set your serving time and let the kitchen clock do the planning.':'Choose a seasonal soup, adjust the quantities and set your soup maker cycle.'; $('oven').hidden=state.tab==='soup';document.querySelector('label[for=oven]').hidden=state.tab==='soup';renderSelections();renderDetails();renderSchedule()}
function change(){if(armed){armed=false;reported.clear();closeAlert()}state.done=[];render()}
$('mealDate').value=state.date;$('mealTime').value=state.time;$('oven').value=state.oven;
for(let [id,key] of [['mealDate','date'],['mealTime','time'],['oven','oven']])$(id).onchange=e=>{if(!e.target.value)return;state[key]=e.target.value;change()};
$('roastTab').onclick=()=>{state.tab='roast';change()};$('soupTab').onclick=()=>{state.tab='soup';change()};
$('serves').onchange=e=>{if(e.target.checkValidity()&&e.target.value){state.serves=Number(e.target.value);renderDetails();save()}};
$('suggestMeal').onclick=()=>{state.selected=state.timeBand==='all'?[...presets[state.diet]]:suggestTimed();change()};
$('clearMeal').onclick=()=>{state.selected=[];change()};
$('timeChoices').onclick=e=>{let b=e.target.closest('[data-band]');if(!b)return;state.timeBand=b.dataset.band;renderSelections();save()};
$('dietChoices').onclick=e=>{let b=e.target.closest('[data-diet]');if(!b)return;state.diet=b.dataset.diet;state.selected=state.selected.filter(id=>fits(D[id],state.diet));change()};
$('christmas').onclick=()=>{state.selected=['gammon','potatoes','carrots','parsnips','broccoli','cauli','pigs','redcabbage','yorkies','gravy'];cfg('pigs').rest=5;change()};
document.addEventListener('click',e=>{let b=e.target.closest('[data-choice]');if(!b)return;let id=b.dataset.choice;if(state.tab==='soup')state.soup=id;else state.selected=state.selected.includes(id)?state.selected.filter(x=>x!==id):[...state.selected,id];change()});
document.addEventListener('change',e=>{let x=e.target;if(x.dataset.event){state.done=x.checked?[...state.done,x.dataset.event]:state.done.filter(y=>y!==x.dataset.event);renderSchedule();return}if(!x.dataset.key)return;let id=x.dataset.id,k=x.dataset.key;if(x.type==='number'&&x.value!==''&&!x.checkValidity()){x.reportValidity();return}if(x.type==='number'&&x.value===''&&!['override','temp'].includes(k)){renderDetails();return}let val=x.type==='number'&&x.value!==''?Number(x.value):x.value;if(id==='soup')state[k]=val;else{let c=cfg(id);c[k]=val;if(k==='method'){c.override='';c.temp=''}}change()});
$('print').onclick=()=>window.print();$('reset').onclick=()=>{state.done=[];reported.clear();armed=false;closeAlert();renderSchedule()};
function beep(){try{if(!audioCtx)return;let o=audioCtx.createOscillator(),g=audioCtx.createGain();o.connect(g);g.connect(audioCtx.destination);o.frequency.value=760;g.gain.value=.17;o.start();o.stop(audioCtx.currentTime+.4)}catch(e){}}
function closeAlert(){ $('alert').hidden=true;clearInterval(alarmLoop);alarmLoop=null}
$('dismiss').onclick=closeAlert;
$('arm').onclick=async()=>{if(armed){armed=false;closeAlert();renderSchedule();return}try{audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();await audioCtx.resume();beep()}catch(e){};armed=true;reported=new Set();try{if(navigator.wakeLock)await navigator.wakeLock.request('screen')}catch(e){};renderSchedule()};
function tick(){$('clock').textContent=fmt(Date.now());let now=Date.now();let next=events.find(e=>!state.done.includes(e.id)&&e.time>now);$('next').innerHTML=next?'<div class="next"><b>Next: '+next.title+'</b><p>'+fmt(next.time)+' · in '+duration(Math.max(1,Math.ceil((next.time-now)/60000)))+'</p>'+(armed?'<small>Alarms active</small>':'')+'</div>':armed?'<div class="next">Alarms active · no future steps</div>':'';if(!armed)return;let due=events.filter(e=>!state.done.includes(e.id)&&!reported.has(e.id)&&e.time<=now);if(due.length){due.forEach(e=>reported.add(e.id));let message=due.map(e=>fmt(e.time)+' — '+e.title+'\n'+e.desc).join('\n\n');$('alertText').textContent=($('alert').hidden?'':$('alertText').textContent+'\n\n')+message;$('alert').hidden=false;beep();if(!alarmLoop)alarmLoop=setInterval(beep,1800)}}
render();setInterval(tick,1000);
