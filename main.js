import HashMap from "./hashMap";

//info in this file is used for testing in REPL for now.
let HashMap = (await import(`./hashMap.js?t=${Date.now()}`)).default;

let hashMap = new HashMap();

hashMap.set("Dan", "Nascimento");
hashMap.set("Nic", "Nascimento");
hashMap.set("Wren", "Nascimento");
hashMap.set("Danielle", "Benisson");
hashMap.set("Mike", "Smallhorn");
hashMap.set("Steve", "Smallhorn");

hashMap.set("Steve", "Jobs");

hashMap.printBucket();

hashMap.set("Steve", "Jobs");

hashMap.get("Steve");
