import fpdf
from fpdf import FPDF

class PDF(FPDF):
    def section_title(self, title):
        self.set_font('Arial', 'B', 11)
        self.set_text_color(0, 0, 0)
        self.cell(0, 5, title, ln=True)
        # Draw a horizontal line spanning the page
        self.line(self.get_x(), self.get_y(), self.get_x() + 190, self.get_y())
        self.ln(2)

    def bullet_text(self, text):
        self.set_font('Arial', '', 10)
        self.set_text_color(0, 0, 0)
        # We use chr(149) for a bullet point in latin-1 (FPDF standard font)
        bullet = chr(149) + "  "
        self.set_x(10 + 2) # Slight indent
        
        # Save original margins
        orig_l_margin = self.l_margin
        
        # Set left margin to align wrapped text
        self.set_left_margin(10 + 2 + self.get_string_width(bullet))
        
        # Print bullet
        self.set_x(10 + 2)
        self.cell(self.get_string_width(bullet), 5, bullet)
        
        # Print text
        self.multi_cell(0, 5, text)
        
        # Restore margins
        self.set_left_margin(orig_l_margin)

    def project_or_edu_header(self, title, date, subtitle, location_or_tech):
        # Line 1: Title (Bold), Date (Bold, Right aligned)
        self.set_font('Arial', 'B', 11)
        self.cell(130, 5, title)
        self.cell(60, 5, date, ln=True, align='R')
        
        # Line 2: Subtitle (Italic), Location/Tech (Italic, Right aligned)
        self.set_font('Arial', 'I', 10)
        if location_or_tech and not location_or_tech.startswith('•'):
            self.cell(130, 5, subtitle)
            self.cell(60, 5, location_or_tech, ln=True, align='R')
        else:
            self.cell(0, 5, subtitle, ln=True)
            
    def skill_line(self, category, items):
        self.set_font('Arial', 'B', 10)
        width = self.get_string_width(category + " ")
        self.cell(width, 5, category + " ")
        self.set_font('Arial', '', 10)
        self.multi_cell(0, 5, items)

pdf = PDF()
pdf.add_page()
pdf.set_margins(10, 12, 10)

# HEADER
pdf.set_font('Arial', 'B', 20)
pdf.set_text_color(0, 0, 0)
pdf.cell(0, 7, 'NAITIK KUMAR', ln=True, align='C')

pdf.set_font('Arial', '', 10)
# Contact Info
pdf.cell(0, 5, '+91 9523311081  |  naitik242424@gmail.com  |  LinkedIn  |  GitHub', ln=True, align='C')
pdf.ln(3)

# SUMMARY
pdf.section_title("SUMMARY")
pdf.set_font('Arial', '', 10)
pdf.multi_cell(0, 5, "Computer Science Engineering student with expertise in Java, Python, SQL, and Data Structures & Algorithms. Experienced in developing machine learning and database-driven applications, including an Intrusion Detection System and Smart Exam Cheating Detection System. Strong analytical thinker with a passion for software engineering, problem-solving, and building impactful technology solutions.")
pdf.ln(3)

# EDUCATION
pdf.section_title("EDUCATION")
pdf.project_or_edu_header("Institute of Integrated learning in Management University", "Aug 2024 - Present", "Bachelor of technology (CSE and AIML); GPA: 8.6", "Greater Noida, India")
pdf.ln(1)
pdf.project_or_edu_header("Grizzly Vidyalaya", "March 2022 - March 2023", "Intermediate, PCM; Grade: 75.4%", "Jharkhand, India")
pdf.ln(3)

# PROJECTS
pdf.section_title("PROJECTS")

# Project 1
pdf.project_or_edu_header("Intrusion Detection System (IDS)", "January 2026 - May 2026", "Python, Pandas, NumPy, Scikit-Learn", "")
pdf.bullet_text("Built a machine learning-based intrusion detection system using the NSL-KDD dataset.")
pdf.bullet_text("Performed data preprocessing and attack classification using Random Forest.")
pdf.ln(2)

# Project 2
pdf.project_or_edu_header("Smart Exam Cheating Detection System", "January 2026 - April 2026", "SQL, MySQL, MariaDB", "")
pdf.bullet_text("Developed a SQL-based system to identify suspicious examination activities.")
pdf.bullet_text("Designed relational database schemas and optimized queries for analysis.")
pdf.ln(2)

# Project 3
pdf.project_or_edu_header("Movie Recommendation System", "", "Python, Pandas, Scikit-Learn", "")
pdf.bullet_text("Built a content-based recommendation system to provide personalized movie suggestions.")
pdf.bullet_text("Processed and cleaned extensive movie datasets using Pandas for feature extraction.")
pdf.ln(3)

# SKILLS SUMMARY
pdf.section_title("TECHNICAL SKILLS")
pdf.skill_line("Domains:", "Data Structures & Algorithms (DSA), Backend Development, Artificial Intelligence & Machine Learning, Software Development, Database Management Systems")
pdf.skill_line("Technical Skills:", "Java, Python, SQL, Spring Boot, REST APIs, NumPy, Pandas, Scikit-Learn, HTML, CSS")
pdf.skill_line("Tools:", "Git, GitHub, Maven, MySQL Workbench, XAMPP, VS Code, IntelliJ IDEA")
pdf.skill_line("Platforms:", "Windows, GitHub, LeetCode")
pdf.skill_line("Soft Skills:", "Problem Solving, Critical Thinking, Communication, Teamwork, Time Management, Adaptability, Quick Learning")

pdf.output("d:/PORTFOLIO/public/resume.pdf")
