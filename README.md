# Moonstone Event Management System

A full-stack web application for digital event management, designed specifically for Medicaps University's cultural festival.

## 🚀 Live Deployment

**URL**: [https://moonstone.medicaps.ac.in/](https://moonstone.medicaps.ac.in/)

**Combined Repository**: https://github.com/StudentDeveloperCommunity/MoonstoneBackend.git

**Deployment Period**: February 10, 2026 – Present

**Backend Developer & Deployment Lead**: Avdhesh Bhadoriya
**Development Team**: Student Developers Community

---

## 📋 Project Overview

### Background Problem
The annual cultural festival traditionally depended on manual, paper-based registrations managed independently by each student club. Students had to queue at multiple desks, submit cash or offline payments, and collect handwritten receipts. Organizers dealt with fragmented data, delayed payment tracking, duplicate entries, and heavy administrative workload. Transparency was minimal and real-time participation visibility was non-existent.

### Solution Implemented
Moonstone is a full-stack web application that completely digitized the event lifecycle. **Backend architecture and API development led by Avdhesh Bhadoriya**, who built the complete server-side infrastructure including authentication, database design, payment verification systems, and deployment management. Students can browse a centralized event catalogue, register instantly without login, upload payment proof, and track their registration status in real time. Administrators use a secure role-based dashboard (Club Admin & Master Admin) for event management, payment verification via UTR, and live reporting.

---

## ✨ Key Features

- **Centralized event listing and registration**
- **Manual payment verification using UTR number**
- **Automatic generation of unique registration IDs**
- **Role-based access (Student / Club Admin / Master Admin)**
- **Sponsor management module**
- **Fully mobile-responsive interface**

---

## 📊 Analytics & Impact

### Vercel Web Analytics (10–17 February 2026)
- **Total Unique Visitors**: 3,000
- **Total Page Views**: 9,131
- **Bounce Rate**: 52%

### Traffic Pattern
A sharp spike occurred on 10–11 February (peak daily visitors > 1,000), perfectly aligned with the festival dates, followed by a steady decline as the event concluded.

### Audience Insights
- **Geography**: 99% from India
- **Devices**: Mobile 75%, Desktop 25%
- **Operating Systems**: 
  - Android 55%
  - iOS 20%
  - GNU/Linux 15%
  - Windows 8%
  - macOS 2%

---

## 🎯 Measurable Results

- The platform successfully processed all real event registrations during the festival, completely replacing the manual system.
- Organizers reported a substantial reduction in manual workload — payment verification and participant lists became centralized and instantly accessible.
- Registration and payment status became fully transparent, eliminating disputes and follow-up queries.
- The project URL ranked at the top of Google search results for "Moonstone Monsoon" and related terms throughout the festival.

---

## 🛠 Technical Achievements

- Complete full-stack implementation with seamless frontend-backend-database integration
- Robust role-based authentication and authorization
- Secure handling of payment proof uploads
- Real-time data synchronization for registration counts and status
- Automated registration ID generation and delivery
- Clean, modular architecture that supported rapid feature additions in the final week

---

## 🏗 Project Structure

```
MoonStone_Backend_new/
├── Backend/                 # Node.js/Express backend API
├── MoonstoneFrontend/       # React frontend application
├── Documentations/         # Project documentation
└── README.md              # This file
```

### Frontend Technology Stack
- **Framework**: React 18 with Vite
- **Styling**: TailwindCSS
- **Icons**: Lucide React
- **State Management**: React Context & Hooks
- **HTTP Client**: Axios
- **Deployment**: Vercel

### Backend Technology Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT tokens
- **File Upload**: Multer
- **Deployment**: Cloud hosting

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB database

### Frontend Installation
```bash
cd MoonstoneFrontend
npm install
npm run dev
```

### Backend Installation
```bash
cd Backend
npm install
npm run dev
```

### Environment Variables
Create a `.env` file in the backend directory with:
```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=5000
```

---

## 💡 Impact on Event Management

Moonstone transformed a fragmented, labour-intensive process into a streamlined, data-driven operation. Organizers gained immediate visibility into participation trends, enabling better resource allocation and on-the-spot schedule adjustments. Students enjoyed a frictionless experience, resulting in higher participation and satisfaction. The centralized sponsor module also simplified coordination with external partners.

---

## 📚 Lessons Learned

- **Eliminating login friction dramatically accelerated user adoption**
- **A simple, reliable manual UTR-based verification workflow proved more practical and trustworthy than rushing a full payment gateway integration**
- **Real-time dashboards significantly reduced communication overhead between clubs and central organizers**
- **Mobile-first design was essential — 75% of traffic came from smartphones**
- **A clean, minimal admin interface allowed non-technical volunteers to use the system effectively within minutes**

---

## 🔮 Future Scope

The architecture is built for easy extension:
- Online payment gateway integration
- Push notifications / WhatsApp confirmations
- Advanced analytics dashboard with demographic insights
- Multi-festival / multi-college tenant support
- API integration with college ERP or identity systems

---

## 🏆 Conclusion

Moonstone has delivered a production-proven, reusable digital event management framework that significantly improved efficiency, transparency, and user experience for the college cultural festival. The platform is now ready to be scaled and adapted for future events across the institution and beyond.

---

## 👥 Development Team

**Lead Developer: Avdhesh Bhadoriya**
- Developed the complete backend architecture and API implementation
- Managed the entire deployment phase and infrastructure setup
- Implemented core functionality including authentication, database design, and payment verification

**Student Developers Community** - A collaborative team of student developers contributing to frontend development and project coordination.

---

## 📞 Support

For technical support or inquiries, please contact the Student Developers Community team.

---

*Last Updated: March 2026*
