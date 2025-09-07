<!-- Let's continue myntra poject -->
=> Now will make header, footer part & let use css externally.

<!-- Let's make code readible and more clean-->
# Modules:
=> "Module" means jo chiz baar baar use ho rhi h, jese "function component", So yhe apne js function ko fn component bolo yha module baat ek hi h.
=> Module ka ek rule h jo logon ne bnaya h, yhe rule react ka nhi h aur jaruri bhi nhi follow krna but code apna clean show krein isliye yhe rule apn follow krte h. Rule yhe h ki saare modules means fn component apn new js files mein likhenge taaki apna code clean rhe ho future mein kuch chnage krna h code toh wo particular funtion module (fn component) mein jaake change kr skhe easily.

<!-- Steps (For clean code)(It's optional but recomended)-->
1. We will make a src folder & put our main js file in it.
2. In that folder, We will make a separate folder names as "component" and put all those fn component in them.
3. Make different separate js files for those all fn components in that "component" folder.
4. Recomended or Advice => Unn js files ka naam unke fn components hi rkho having first letter capital, so that anyone can easily understand & readiable from their name that this files is what about.

Like: for Cards, headers, footers etc. different js files for different fn components.

<!-- export & import -->
# Now, how main js file will get access of all those js files where our functionality has written as fn component ?
=> Will use "export" & "import" to use them. "import" will use by that file which want to use other file data & "export" will allows to use that data to other file which is taking it using import.

<!-- 2 ways to write export -->
1. Last mein likho => "export default fn_component_name";
2. fn component k saath hi likh do staring mein => 

   export default function Header(){
}

<!-- import only 1 way to write -->

import component_name from "file_location with name"

example:- import Header from "./component/Header";

# We can give all js files name as extension ".jsx" also same like we are getting with "vite" bundler, nothing will impact, it's optional.
=> Recommendation: .jsx file extenion tbhi likhe agar aapne jxs ka use kiya h otherwise no.

=> Now if we run our project by using "npx parcel index.html",then it's again also works smoothly without any error like earlier.

<!-- Dummy data also in a separate file -->
=> Dummy data jo genrate kiya h usko bhi alag se ek "utiles" naam ke folder mein daal skte ho. "utile" means "utilities".
=> Isme sara apna data like images, dummy data wgrh daal skte h
=> So, will put that array of data in this files

=> folder ka naam kuch bhi rkh skte h apne convention k hisab se bhi. 
=> Yha to apn bas jo company mein standard naam follow hota h wo kr rhe h bas jese "utiles", "src", "component" & etc, it's not mandatory to use same these names.
=> Let name "dummy.js" file name in that "utilies" folder for that dummy data.
=> Iss array data waali file ko bhi import aur export krna padega bcoz isko bhi apne use kr rhe h apne main js files mein for project
  => export default arr;
  => import arr from "./utiles/dummy";

<!-- Important rule -->  
=> Iss arr ke aage apne direct nhi likh skte export, jese apne fn component mein kr skte h.
=> Means, let, const, var inme se kisi k aage "export" waala jo direct way h wo use nhi kr skte, last end mein "export" likhne waale way ko hi follow krna padega.

<!-- V. Impartant Doubt -->
=> Ek hi file mein ek se jada export likhna ho toh wo kese hoga ??

=> Means, let suppose wo dummay array aur ek koi fn compponent h inn dono ko export kraana chaate h toh apne kya krein .

<!-- Solution -->
=> Ek files mein ek hi export "default" hoga.
=> So, hum ussi fn component k aage likh denge "export" without using "default"

Example:-

const arr = [........];

// Export fn component direct
export function Greet(){
    return .....
}

export function Meet(){
    return .....
}

export default arr; => export arr

<!-- Now, innko jo direct export kiye h without default waale apn upar inko import kese krein kisi file mein -->
=> By using curly braces:-
=> Like this:-
   
   import {Greet, Meet} from "...";
   import {Meet} from "...";
   import {Greet} from "...";

=> Can give our desire name also to that import fn component while importing

Example:-

import {Greet as goa};
import Card as cat;

<!-- What is Use or advantage of using of this above concept of renaming that
fn components while importing -->
=> Essa ho skta h jo aapne import kiya h uss naam se already koi variable bna ho, mean wo naam already use ho uss file mein, so that's why we use "as" to change name of that component.

# Very Important:
<!-- Why to use react -->
=> React apna most efficient way se DOM ko manipulate krta h & hume sirf apne UI banane pr focus krna chaiye aur krna bhi padta h bcoz DOM manipulation wala 
kaam "React" kr deta h kudh se.
=> "DOM Manipulate" krna mtlb HTML files mein kuch changes krna, so yhe
saara kaam react kudh se kr deta h jesa apne iss prject mein hum bas apne App.js file ko call kr de rhe, usko root file me daalne wala kaam, mtlb index file mein daalne waala kaam react kr de rha h kudh se.

<!-- Let upload production ready code in github -->
1. Delete dist folder
2. write=> npx parcel build index.html => It will create that dist folder again but this time it's 
for production ready optimized code
3. Copy that dist folder and remove mapping file from it.
4. Now we can deploy that dist copied folder for production.
5. Now all ode will be optimized with having only, html, css and js file, nothing else.

<!-- Node module folder should not be there while uploading this project code on github -->
1. Create folder ".gitignore"
2. write "node_modules/" in it
3. use "git add .gitignore" in terminal while adding other files on github

