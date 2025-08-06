const auth = firebase.auth();
const db = firebase.firestore();
const statusCheck = document.getElementById("nameCheck0");
const goalInput = document.getElementById("goal");
const provider = new firebase.auth.GoogleAuthProvider();
const userRef = db.collection("users");
const hallRef = db.collection("halls");
const westVillageRef = db.collection("halls").doc("west-village");
const naveRef = db.collection("halls").doc("north-ave-dining-hall");
const brittainRef = db.collection("halls").doc("brittain");

const dietInput = document.getElementById("dropdown-1");
const restrictionsInput = document.getElementById("dropdown-3");

let startVal = statusCheck.innerHTML;
console.log(startVal);
let unsubscribe;

if (statusCheck.innerHTML != startVal) {
    window.location.href = "page3.html";
}


function googleLogin() {
    console.log(auth.signInWithPopup(provider));
    
}

function googleLogout() {
    console.log(auth.signOut());
    console.log("signed out");
}

function signIn() {
    window.location.href = "page3.html";
}


auth.onAuthStateChanged(async user => {
    if (user) {
        console.log(user.displayName);
        const snapshot = await userRef.where('email', '==', user.email).get();
        if (snapshot.empty) {
            userRef.add({
                name: user.displayName,
                email: user.email,
                height: 70,
                weight: 140,
                sexMale: true,
                activity: 4,
                goal: dietInput.value,
                restrictions: restrictionsInput.value  
            });
          }
          snapshot.forEach(doc => {
            console.log(doc.id, '=>', doc.data());
          });
          statusCheck.innerHTML = user.displayName;
        }
    else {
        statusCheck.innerHTML = "Not Signed in.";
    }
})

