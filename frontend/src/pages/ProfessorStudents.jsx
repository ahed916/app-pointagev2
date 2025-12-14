// src/pages/ProfessorStudents.jsx
import React from "react";
import ProfessorStudentTable from "../components/ProfessorStudentsTable";

export default function ProfessorStudents() {
  // Fake student data matching your dashboard
  const fakeStudents = [
    // L2INFO-TD1 (24 students - showing 8)
    { id: 1, nom: "Ahed Hmad", email: "ahedhmad@gmail.com", classe: "L2INFO-TD1", subject: "Java", avatar: "https://i.pravatar.cc/150?u=ahed" },
    { id: 2, nom: "Sarah Ben Ali", email: "sarah.benali@gmail.com", classe: "L2INFO-TD1", subject: "Java", avatar: "https://i.pravatar.cc/150?u=sarah" },
    { id: 3, nom: "Karim Zouari", email: "karim.zouari@gmail.com", classe: "L2INFO-TD1", subject: "Conception", avatar: "https://i.pravatar.cc/150?u=karim" },
    { id: 4, nom: "Amira Trabelsi", email: "amira.trabelsi@gmail.com", classe: "L2INFO-TD1", subject: "AI", avatar: "https://i.pravatar.cc/150?u=amira" },
    { id: 5, nom: "Youssef Gharbi", email: "youssef.gharbi@gmail.com", classe: "L2INFO-TD1", subject: "Java", avatar: "https://i.pravatar.cc/150?u=youssef" },
    { id: 6, nom: "Nadia Bouaziz", email: "nadia.bouaziz@gmail.com", classe: "L2INFO-TD1", subject: "Conception", avatar: "https://i.pravatar.cc/150?u=nadia" },
    { id: 7, nom: "Mehdi Khelifi", email: "mehdi.khelifi@gmail.com", classe: "L2INFO-TD1", subject: "AI", avatar: "https://i.pravatar.cc/150?u=mehdi" },
    { id: 8, nom: "Ines Masmoudi", email: "ines.masmoudi@gmail.com", classe: "L2INFO-TD1", subject: "Java", avatar: "https://i.pravatar.cc/150?u=ines" },
    
    // L3INFO-TD2 (18 students - showing 6)
    { id: 9, nom: "Leila Gharbi", email: "leila.gharbi@gmail.com", classe: "L3INFO-TD2", subject: "SOA", avatar: "https://i.pravatar.cc/150?u=leila" },
    { id: 10, nom: "Tarek Jarraya", email: "tarek.jarraya@gmail.com", classe: "L3INFO-TD2", subject: "Dev Mobile", avatar: "https://i.pravatar.cc/150?u=tarek" },
    { id: 11, nom: "Safa Ben Salah", email: "safa.bensalah@gmail.com", classe: "L3INFO-TD2", subject: "Machine Learning", avatar: "https://i.pravatar.cc/150?u=safa" },
    { id: 12, nom: "Omar Dridi", email: "omar.dridi@gmail.com", classe: "L3INFO-TD2", subject: "SOA", avatar: "https://i.pravatar.cc/150?u=omar" },
    { id: 13, nom: "Rim Ben Amor", email: "rim.benamor@gmail.com", classe: "L3INFO-TD2", subject: "Machine Learning", avatar: "https://i.pravatar.cc/150?u=rim" },
    { id: 14, nom: "Fedi Chaabane", email: "fedi.chaabane@gmail.com", classe: "L3INFO-TD2", subject: "Dev Mobile", avatar: "https://i.pravatar.cc/150?u=fedi" },
    
    // L1TIC-TD1 (32 students - showing 8)
    { id: 15, nom: "Oumayma", email: "oumayma@gmail.com", classe: "L1TIC-TD1", subject: "Dev Web", avatar: "https://i.pravatar.cc/150?u=oumayma" },
    { id: 16, nom: "Saleh", email: "saleh@gmail.com", classe: "L1TIC-TD1", subject: "Dev Mobile", avatar: "https://i.pravatar.cc/150?u=saleh" },
    { id: 17, nom: "Mohamed Trabelsi", email: "mohamed.trabelsi@gmail.com", classe: "L1TIC-TD1", subject: "French", avatar: "https://i.pravatar.cc/150?u=mohamed" },
    { id: 18, nom: "Ahed2", email: "ahed2@gmail.com", classe: "L1TIC-TD1", subject: "Dev Web", avatar: "https://i.pravatar.cc/150?u=ahed2" },
    { id: 19, nom: "Ahed3", email: "ahed3@gmail.com", classe: "L1TIC-TD1", subject: "Dev Web", avatar: "https://i.pravatar.cc/150?u=ahed3" },
    { id: 20, nom: "Fatma Gharbi", email: "fatma.gharbi@gmail.com", classe: "L1TIC-TD1", subject: "French", avatar: "https://i.pravatar.cc/150?u=fatma" },
    { id: 21, nom: "Ali Ben Amor", email: "ali.benamor@gmail.com", classe: "L1TIC-TD1", subject: "Dev Mobile", avatar: "https://i.pravatar.cc/150?u=ali" },
    { id: 22, nom: "Hana Bouaziz", email: "hana.bouaziz@gmail.com", classe: "L1TIC-TD1", subject: "Dev Web", avatar: "https://i.pravatar.cc/150?u=hana" },
    
    // M2AI-G1 (13 students - showing 5)
    { id: 23, nom: "Sami Trabelsi", email: "sami.trabelsi@gmail.com", classe: "M2AI-G1", subject: "Advanced ML", avatar: "https://i.pravatar.cc/150?u=sami" },
    { id: 24, nom: "Nour Ben Salah", email: "nour.bensalah@gmail.com", classe: "M2AI-G1", subject: "Computer Vision", avatar: "https://i.pravatar.cc/150?u=nour" },
    { id: 25, nom: "Zied Khelifi", email: "zied.khelifi@gmail.com", classe: "M2AI-G1", subject: "NLP", avatar: "https://i.pravatar.cc/150?u=zied" },
    { id: 26, nom: "Mariem Gharbi", email: "mariem.gharbi@gmail.com", classe: "M2AI-G1", subject: "Deep Learning", avatar: "https://i.pravatar.cc/150?u=mariem" },
    { id: 27, nom: "Khaled Dridi", email: "khaled.dridi@gmail.com", classe: "M2AI-G1", subject: "Reinforcement Learning", avatar: "https://i.pravatar.cc/150?u=khaled" }
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-semibold mb-6 text-gray-800">My Students</h1>
      <ProfessorStudentTable students={fakeStudents} loading={false} error={null} />
    </div>
  );
}