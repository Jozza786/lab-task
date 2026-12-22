const members = [
  { name: "Ali",   plan: "Gold",   fee: 5000, active: true  },
  { name: "Sara",  plan: "Silver", fee: 3500, active: false },
  { name: "Usman", plan: "Gold",   fee: 5000, active: true  },
  { name: "Hina",  plan: "Basic",  fee: 2000, active: true  },
  { name: "Bilal", plan: "Silver", fee: 3500, active: true  }
];

// 1. names of active members: filter, then map
const activeNames = members.filter((m) => m.active).map((m) => m.name);
console.log(activeNames); // Ali, Usman, Hina, Bilal

// 2. total fee of active members (start sum at 0)
const total = members.filter((m) => m.active).reduce((sum, m) => sum + m.fee, 0);
console.log(total); // 15500

// 3. spread makes a new array, the old one is unchanged
const addMember = (list, member) => [...list, member];
const newList = addMember(members, { name: "Zara", plan: "Basic", fee: 2000, active: true });
console.log(members.length, newList.length); // 5 6

// 4. wait 1 second, then return the array
async function loadMembers() {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return members;
}

(async () => {
  try {
    const data = await loadMembers();
    console.log(data);
  } catch (error) {
    console.log("Error:", error.message);
  }
})();
