import React, { useState, useEffect } from "react";
import Header from "./Dashboard/Header";
import Sidebar from "./Dashboard/Sidebar";
import Inbox from "./Dashboard/Inbox";
import RightPanel from "./Dashboard/RightPanel";
import EmailList from "./Dashboard/EmailList";      
import Modal from "./Dashboard/Modal"; 
import AnalyticsModal from "./Dashboard/AnalyticsModal";
import { mockEmails } from "./data/mockEmails";

const App = () => {
  const [emails, setEmails] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedEmail, setSelectedEmail] = useState(null); // <-- NEW

  useEffect(() => {
    setEmails(mockEmails);
  }, []);

  const filteredEmails =
    selectedCategory === "all"
      ? emails
      : emails.filter((mail) => mail.category === selectedCategory);

  const handleDeleteSpam = () => {
    if (window.confirm("Delete all spam mails?")) {
      setEmails(emails.filter((mail) => mail.category !== "spam"));
      alert("✅ Spam deleted!");
    }
  };

  const handleLogout = () => alert("🚪 Logged out!");

  const handleOpenEmail = (email) => {
    setSelectedEmail(email); // open mail
  };

  const handleBackToInbox = () => {
    setSelectedEmail(null); // go back
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-100 text-blue-950 font-poppins">
      <Header onDeleteSpam={handleDeleteSpam} />

      <div className="flex flex-col md:flex-row gap-5 p-5">
        <Sidebar
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          onLogout={handleLogout}
        />

        <div className="flex-1">
          {!selectedEmail ? (
            <Inbox emails={filteredEmails} onOpenEmail={handleOpenEmail} />
          ) : (
            <EmailDetail email={selectedEmail} onBack={handleBackToInbox} />
          )}
        </div>

        <div className="w-full md:w-[330px]">
          <RightPanel emails={emails} />
        </div>
      </div>
    </div>
  );
};

export default App;
