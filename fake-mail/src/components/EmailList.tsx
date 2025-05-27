import React from 'react';
import { 
  List, 
  ListItem, 
  ListItemText, 
  Paper, 
  Typography, 
  Box,
  IconButton,
  Button
} from '@mui/material';
import { AttachFile as AttachFileIcon } from '@mui/icons-material';

interface Email {
  id: string;
  from: string;
  subject: string;
  date: string;
  hasAttachment: boolean;
  attachmentName?: string;
  attachments?: string[];
  content: string;
  isOfficial?: boolean;
}

const mockEmails: Email[] = [
  {
    id: '1',
    from: 'CISO',
    subject: 'Critical Security Alert – Ransomware Detected on Hospital Network',
    date: 'Mar. 3',
    hasAttachment: true,
    attachments: ['UVEBE3NP4WND.wav', 'LOGS.txt'],
    content: "Dear IT Security Team,\n\n" +
      "We have detected a critical security incident affecting several machines within the hospital's network. Our analysis indicates that the systems have been compromised by a ransomware attack. Below are the details of the incident:\n\n" +
      "● Type: Ransomware Attack\n" +
      "● Date of Detection: 03/03/2025\n" +
      "● Affected Machines: Multiple workstations and servers\n" +
      "● IP Addresses Involved: Refer to the attached log file for detailed information.\n\n" +
      "Attack Description: The ransomware has encrypted critical files on the affected systems and left a threatening audio message. The attacker demands immediate payment and the resignation of our critical political patient from the future election in exchange of the decryption keys.\n\n" +
      "Please find attached the logs containing relevant IP addresses and timestamps that indicate malicious activity.\n" +
      "Additionally, an audio message from the attacker is available in attached files.\n\n" +
      "Immediate Actions Recommended:\n" +
      "1. Isolate the infected machines from the network.\n" +
      "2. Verify and update all security patches.\n" +
      "3. Restore affected files from secure backups.\n" +
      "4. Report the incident to law enforcement.\n\n" +
      "If further information is required, feel free to reach out to us.\n\n" +
      "Best regards,\n" +
      "CERT Incident Response Team"
  },
  {
    id: '2',
    from: 'Cybercare Security Lodge',
    subject: '[Weekly Report] Hospital Parking Entry and Exit Log + New Policy',
    date: 'Mar. 3',
    hasAttachment: true,
    attachments: ['Week3.xlsx'],
    content: "Hello,\n\n" +
      "Please find attached the weekly report for the hospital parking entries and exits. The report covers the period from the 21/02 to the 27/02 and includes the following details for each entry:\n\n" +
      "Full Name\n" +
      "Entry Time\n" +
      "Exit Time\n" +
      "Status (Medical Staff, Security Staff, Administrative Staff, Patient, Visitor)\n\n" +
      "If you have any questions or require further information, feel free to reach out.\n\n" +
      "By the way a new policy has been established since the week of the 14th of february. Patients can stay more than 1 day in the hospital which explain the fact that this message is a few days late due to some technical problems.\n\n" +
      "Best regards,\n" +
      "Parking Control Team\n" +
      "Hospital Security Department"
  },
  {
    id: '3',
    from: 'CISO',
    subject: 'Reminder - Internal Security Audit',
    date: 'Feb. 27',
    hasAttachment: false,
    content: "Hello,\n\n" +
      "The internal security audit starts next week. Please ensure that all updates have been applied.\n\n" +
      "Contact us if you have any questions.\n\n" +
      "Security Team - CyberCare"
  },
  {
    id: '4',
    from: 'CloudHealth Solutions',
    subject: 'Special Offer - Secure Hosting for Medical Data',
    date: 'Feb. 25',
    hasAttachment: false,
    content: "Hello,\n\n" +
      "Our secure cloud hosting solution ensures full compliance and optimal protection for patient data. Discover our offers on our official website.\n\n" +
      "Best regards,\n" +
      "Sophie L.\n\n" +
      "CloudHealth Solutions"
  },
  {
    id: '5',
    from: 'IT Support',
    subject: 'Software Update - Diagnostic Tools',
    date: 'Feb. 24',
    hasAttachment: false,
    content: "Hello,\n\n" +
      "A software update for diagnostic tools will take place on Sunday morning.\n\n" +
      "Please save your work before this period. Thank you for your cooperation.\n\n" +
      "IT Support"
  },
  {
    id: '12',
    from: 'CyberCare Security Lodge',
    subject: 'Confidential Update on Mayor Julian Saint-Clair\'s Hospitalization',
    date: 'Feb. 23',
    hasAttachment: false,
    content: "Dear RSSI,\n\n" +
      "I am reaching out to inform you that Mayor Julian Saint-Clair has been hospitalized at CyberCare for the past month. Unfortunately, his condition has not significantly improved, and his hospitalization will be extended.\n\n" +
      "For political reasons, his hospitalization must remain strictly confidential. This is why neither he nor his two private bodyguards appear in the parking CSV logs.\n\n" +
      "At this time, only the lodge security team, yourself, and the designated physician assigned to his case are aware of his presence. We trust that this confidentiality will be maintained to prevent any unnecessary speculation or external pressure.\n\n" +
      "Please let us know if you require any further clarification.\n\n" +
      "Best regards,\n\n" +
      "Head of Security\n\n" +
      "CyberCare Security Lodge"
  },
  {
    id: '77',
    from: 'IT Support',
    subject: 'Internal Survey - IT Services Satisfaction',
    date: 'Feb. 22',
    hasAttachment: false,
    content: "Hello,\n\n" +
    "Your feedback matters! We want to improve our IT services and would love to hear from you. Take 2 minutes to complete this short survey.\n\n" +
    "Please go to the reception from 9 am to 8 pm, tomorrow, to complete the survey.\n\n" +
    "Thanks in advance!\n\n" +
    "IT Support - CyberCare"
  },
  {
    id: '13',
    from: 'CyberCare Security Lodge',
    subject: '[Weekly Report] Hospital Parking Entry and Exit Log',
    date: 'Feb. 21',
    hasAttachment: true,
    attachments: ['Week2.xlsx'],
    content: "Hello,\n\n" +
      "Please find attached the weekly report for the hospital parking entries and exits. The report covers the period from the 14/02 to the 20/02 and includes the following details for each entry:\n\n" +
      "Full Name\n" +
      "Entry Time\n" +
      "Exit Time\n" +
      "Status (Medical Staff, Security Staff, Administrative Staff, Patient, Visitor)\n\n" +
      "If you have any questions or require further information, feel free to reach out.\n\n" +
      "Best regards,\n" +
      "CyberCare Security Lodge"
  },
  {
    id: '78',
    from: 'IT Support',
    subject: 'New Backup Procedure for Medical Records',
    date: 'Feb. 21',
    hasAttachment: false,
    content: "Hello,\n\n" +
      "Starting next Monday, a new backup procedure will be implemented for medical records. A detailed guide will be sent to all concerned users.\n\n" +
      "Thank you for your attention.\n\n" +
      "IT Support - CyberCare"
  },
  {
    id: '79',
    from: 'Event Team',
    subject: 'Invitation to the "CyberHealth & Resilience" Seminar',
    date: 'Feb. 20',
    hasAttachment: false,
    content: "Hello,\n\n" +
      "We are pleased to invite you to our seminar on digital resilience in healthcare environments. Expect expert talks and hands-on workshops.\n\n" +
      "Friday, 10 AM | Auditorium A\n\n" +
      "Register at the reception. See you soon,\n" +
      "Event Team."
  },
  {
    id: '80',
    from: 'NeuroDefTech',
    subject: 'Partnership - Advanced Cybersecurity Solutions',
    date: 'Feb. 19',
    hasAttachment: false,
    content: "Hello,\n\n" +
      "We offer a complete range of cybersecurity solutions for hospital infrastructures, including:\n\n" +
      "● Protection of connected medical devices\n" +
      "● Advanced intrusion detection\n" +
      "● Compliance with digital health regulations\n\n" +
      "Would you be interested in a presentation?\n\n" +
      "Best regards,\n" +
      "Max B.\n" +
      "NeuroDefTech."
  },
  {
    id: '81',
    from: 'IT Support',
    subject: 'Minor Incident - Temporary VPN Outage',
    date: 'Feb. 18',
    hasAttachment: false,
    content: "Hello,\n\n" +
      "We are currently experiencing an issue with the VPN. Our network team is working on it, and normal access is expected to be restored by 2 PM.\n\n" +
      "Thank you for your patience.\n\n" +
      "IT Support"
  },
  {
    id: '82',
    from: 'Training Team',
    subject: 'Lunch & Learn - AI in Medicine',
    date: 'Feb. 17',
    hasAttachment: false,
    content: "Hello,\n\n" +
      "Don't miss our next \"Lunch & Learn\" on the impact of AI in medicine!\n" +
      "Guest speaker: Dr. A. Lemoine, expert in AI for healthcare.\n" +
      "🗓 Thursday, 12 PM | 📍Conference Room 1\n\n" +
      "See you there!\n" +
      "Training Team."
  },
  {
    id: '22',
    from: 'Security Team',
    subject: 'Access Badge Replacement - New Security Policy',
    date: 'Feb. 16',
    hasAttachment: false,
    content: "Hello,\n\n" +
      "Following our security policy update, all access badges for medical staff will be replaced by the end of the month. Please visit the security office between 9 AM and 6 PM, bringing your old badge and an ID.\n\n" +
      "Security Team - CyberCare"
  },
  {
    id: '83',
    from: 'CyberAssure',
    subject: 'Exclusive Offer - Legal Protection for Cyber-Medical Infrastructures',
    date: 'Feb. 15',
    hasAttachment: false,
    content: "Hello,\n\n" +
      "CyberAssure provides an insurance policy tailored to the risks of connected medical infrastructures, covering:\n\n" +
      "● Cyberattacks and ransomware\n" +
      "● Misuse of patient data systems\n" +
      "● Legal liability in case of security breaches\n\n" +
      "Protect your patients and data with our special offer!\n" +
      "Contact us for a personalized quote.\n\n" +
      "Sarah K.\n" +
      "CyberAssure"
  },
  {
    id: '14',
    from: 'CyberCare Security Lodge',
    subject: '[Weekly Report] Hospital Parking Entry and Exit Log',
    date: 'Feb. 14',
    hasAttachment: true,
    attachments: ['Week1.xlsx'],
    content:  "Hello,\n\n" +
    "Please find attached the weekly report for the hospital parking entries and exits. The report covers the period from the 7/02 to the 13/02 and includes the following details for each entry:\n\n" +
    "Full Name\n" +
    "Entry Time\n" +
    "Exit Time\n" +
    "Status (Medical Staff, Security Staff, Administrative Staff, Patient, Visitor)\n\n" +
    "If you have any questions or require further information, feel free to reach out.\n\n" +
    "Best regards,\n" +
    "CyberCare Security Lodge"
  },
  
  {
    id: '5',
    from: 'IT Support',
    subject: 'Scheduled Update - Administrative Servers',
    date: 'Feb. 14',
    hasAttachment: false,
    content: "Hello, A maintenance operation on the administrative servers is scheduled for Tuesday from 2 AM to 4 AM. Expect minor disruptions. All access will be restored by 5 AM. Thank you for your understanding.\n\n" +
    "IT Support - CyberCare"
  },
  {
    id: '6',
    from: 'CyberMed Solutions',
    subject: 'Invitation - Demonstration of Our New Diagnostic AI',
    date: 'Feb. 13',
    hasAttachment: false,
    content: "Dear Chief Information Security Officer,\n\n We invite you to an exclusive presentation of NeuroScan 2.0, our latest predictive diagnostic AI. This demo will take place on Thursday at 3 PM via video conference and will cover :\n\n"+
    "● New AI features applied to medicine\n"+
    "● Security and compliance of patient data\n"+
    "● User feedback from early adopters\n\n"+

    "Best regards, Julia Martens CyberMed Solutions."
  },
  {
    id: '8',
    from: 'CyberCare HR',
    subject: '[Reminder] Pizza Night at CyberCare - Friday 8 PM',
    date: 'Feb. 12',
    hasAttachment: false,
    content: "Hello everyone, Just a quick reminder about the pizza night this Friday in the break room on the 3rd floor starting at 8 PM! Join us, we've got something for everyone (yes, even vegan options!).\n\n" +
"See you soon, The HR Team."
  },

];

const EmailList: React.FC = () => {
  const [selectedEmail, setSelectedEmail] = React.useState<Email | null>(null);

    const handleDownload = (attachmentName: string) => {
      // Créer un lien vers le fichier dans le dossier public/downloads
      const fileUrl = process.env.PUBLIC_URL + '/downloads/' + attachmentName;
      
      // Créer un élément <a> temporaire pour le téléchargement
      const link = document.createElement('a');
      link.href = fileUrl;
      link.download = attachmentName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    };

  return (
    <Box sx={{ 
      display: 'flex', 
      gap: 2, 
      backgroundColor: '#1a1a1a',
      minHeight: '100vh',
      p: 2
    }}>
      {/* Liste des emails - maintenant plus étroite (2/5) */}
      <Paper elevation={3} sx={{ 
        flex: 2, 
        backgroundColor: '#2d2d2d',
        borderRadius: 2,
        border: '1px solid #404040'
      }}>
        <List>
          {mockEmails.map((email) => (
            <ListItem
              key={email.id}
              divider
              sx={{
                borderBottom: '1px solid #404040',
                '&:hover': {
                  backgroundColor: '#363636',
                },
                backgroundColor: selectedEmail?.id === email.id ? '#1a1a1a' : 'inherit',
                cursor: 'pointer',
                transition: 'background-color 0.2s ease',
                borderLeft: selectedEmail?.id === email.id ? '3px solid #00ff00' : '3px solid transparent',
              }}
              onClick={() => setSelectedEmail(email)}
            >
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                width: '100%',
                color: '#e0e0e0',
                opacity: selectedEmail?.id === email.id ? 1 : 0.8,
              }}>
                <ListItemText
                  primary={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography 
                        component="span" 
                        variant="body1" 
                        sx={{ 
                          fontFamily: 'JetBrains Mono, monospace',
                          color: '#00ff00'
                        }}
                      >
                        {email.from}
                      </Typography>
                      <Typography 
                        component="span" 
                        variant="body1" 
                        sx={{ 
                          color: '#b0b0b0',
                          fontFamily: 'JetBrains Mono, monospace'
                        }}
                      >
                        {email.subject}
                      </Typography>
                    </Box>
                  }
                />
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, ml: 'auto' }}>
                  {email.hasAttachment && (
                    <IconButton size="small" sx={{ color: '#00ff00' }}>
                      <AttachFileIcon />
                    </IconButton>
                  )}
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      color: '#808080',
                      fontFamily: 'JetBrains Mono, monospace'
                    }}
                  >
                    {email.date}
                  </Typography>
                </Box>
              </Box>
            </ListItem>
          ))}
        </List>
      </Paper>

      {/* Détail de l'email - maintenant plus large (3/5) */}
      {selectedEmail && (
        <Paper elevation={3} sx={{ 
          flex: 3, 
          p: 3,
          backgroundColor: '#2d2d2d',
          borderRadius: 2,
          border: '1px solid #404040'
        }}>
          <Typography 
            variant="h6" 
            gutterBottom
            sx={{ 
              color: '#00ff00',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '1.1rem'
            }}
          >
            {selectedEmail.subject}
          </Typography>
          <Typography 
            variant="subtitle2" 
            sx={{ 
              color: '#b0b0b0',
              fontFamily: 'JetBrains Mono, monospace',
              mb: 2
            }}
          >
            From: {selectedEmail.from}
            <br />
            Date: {selectedEmail.date}
          </Typography>

          <Box sx={{ mt: 2 }}>
            <Typography 
              variant="body1" 
              sx={{ 
                whiteSpace: 'pre-line',
                fontFamily: 'JetBrains Mono, monospace',
                color: '#e0e0e0',
                lineHeight: 1.6
              }}
            >
              {selectedEmail.content}
            </Typography>
          </Box>

          {/* Section pièces jointes */}
          {selectedEmail.hasAttachment && selectedEmail.attachments && (
            <Box sx={{ 
              mt: 3,
              pt: 2,
              borderTop: '1px solid #404040',
              display: 'flex',
              flexDirection: 'column',
              gap: 1
            }}>
              <Typography 
                variant="subtitle2" 
                sx={{ 
                  fontWeight: 'bold', 
                  mb: 1,
                  color: '#00ff00',
                  fontFamily: 'JetBrains Mono, monospace'
                }}
              >
                Attachments:
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                {selectedEmail.attachments.map((attachment, index) => (
                  <Button
                    key={index}
                    variant="outlined"
                    size="small"
                    startIcon={<AttachFileIcon />}
                    onClick={() => handleDownload(attachment)}
                    sx={{ 
                      textTransform: 'none',
                      color: '#00ff00',
                      borderColor: '#00ff00',
                      fontFamily: 'JetBrains Mono, monospace',
                      '&:hover': {
                        backgroundColor: 'rgba(0, 255, 0, 0.1)',
                        borderColor: '#00ff00'
                      }
                    }}
                  >
                    {attachment}
                  </Button>
                ))}
              </Box>
            </Box>
          )}
        </Paper>
      )}
    </Box>
  );
};

export default EmailList;