import type { User, VisitLog, VisitPurpose } from '@/lib/types';
import { add, sub } from 'date-fns';

let users: User[] = [
  { id: '20230101', name: 'Juan Dela Cruz', email: 'j.delacruz@neu.edu.ph', college: 'College of Engineering', isBlocked: false, avatarUrl: 'https://picsum.photos/seed/1/200/200', password: 'password123' },
  { id: '20230202', name: 'Maria Santos', email: 'm.santos@neu.edu.ph', college: 'College of Arts and Sciences', isBlocked: false, avatarUrl: 'https://picsum.photos/seed/2/200/200', password: 'password123' },
  { id: '20230303', name: 'Peter Jones', email: 'p.jones@neu.edu.ph', college: 'College of Business Administration', isBlocked: true, avatarUrl: 'https://picsum.photos/seed/3/200/200', password: 'password123' },
  { id: '20230404', name: 'Li Wei', email: 'l.wei@neu.edu.ph', college: 'College of Computer Studies', isBlocked: false, avatarUrl: 'https://picsum.photos/seed/4/200/200', password: 'password123' },
  { id: '20230505', name: 'Anna Garcia', email: 'a.garcia@neu.edu.ph', college: 'Office of the President', isBlocked: false, avatarUrl: 'https://picsum.photos/seed/5/200/200', password: 'password123' },
];

const visitPurposes: VisitPurpose[] = ['Reading books', 'Research', 'Computer use', 'Assignments', 'Group study'];
let visitLogs: VisitLog[] = [];

// Generate some fake historical data
const today = new Date();
for (let i = 0; i < 90; i++) { // 90 days of data
    const date = sub(today, { days: i });
    const visitsToday = Math.floor(Math.random() * 20) + 5; // 5 to 24 visits per day
    for(let j = 0; j < visitsToday; j++) {
        const randomUser = users[Math.floor(Math.random() * users.length)];
        const randomPurpose = visitPurposes[Math.floor(Math.random() * visitPurposes.length)];
        const hour = Math.floor(Math.random() * 10) + 8; // 8am to 5pm
        const minute = Math.floor(Math.random() * 60);
        const timestamp = new Date(date.getFullYear(), date.getMonth(), date.getDate(), hour, minute);

        visitLogs.push({
            id: `v${visitLogs.length + 1}`,
            userId: randomUser.id,
            userName: randomUser.name,
            userCollege: randomUser.college,
            timestamp,
            purpose: randomPurpose,
        });
    }
}

visitLogs.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

export async function findUser(id?: string, email?: string): Promise<User | undefined> {
  if (id) {
    return users.find(u => u.id === id);
  }
  if (email) {
    return users.find(u => u.email.toLowerCase() === email.toLowerCase());
  }
  return undefined;
}

export async function addUser(userData: Omit<User, 'isBlocked' | 'avatarUrl'>): Promise<User> {
  const existingUserById = await findUser(userData.id);
  if (existingUserById) {
    throw new Error('A user with this ID already exists.');
  }
  const existingUserByEmail = await findUser(undefined, userData.email);
  if (existingUserByEmail) {
    throw new Error('A user with this email already exists.');
  }

  const newUser: User = {
    ...userData,
    isBlocked: false,
    avatarUrl: `https://picsum.photos/seed/${userData.id}/200/200`,
  };
  users.unshift(newUser);
  return newUser;
}


export async function addVisitLog(userId: string, purpose: VisitPurpose): Promise<VisitLog> {
  const user = await findUser(userId);
  if (!user) {
    throw new Error('User not found');
  }

  const newLog: VisitLog = {
    id: `v${Date.now()}`,
    userId: user.id,
    userName: user.name,
    userCollege: user.college,
    timestamp: new Date(),
    purpose,
  };

  visitLogs = [newLog, ...visitLogs];
  return newLog;
}

export async function getVisitLogs(): Promise<VisitLog[]> {
    return visitLogs;
}

export async function getUsers(): Promise<User[]> {
    return users;
}

export async function toggleUserBlock(userId: string): Promise<User> {
    const user = await findUser(userId);
    if(!user) {
        throw new Error('User not found');
    }
    user.isBlocked = !user.isBlocked;
    users = users.map(u => u.id === userId ? user : u);
    return user;
}
