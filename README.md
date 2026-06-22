# Study with Iftikhar - Educational Platform

Welcome to the **Study with Iftikhar** platform! This website serves as a central hub for students to access premium educational content, expert subject explanations, exam solutions, and guess papers provided by Sir Iftikhar.

## How the Platform Works

The platform is divided into two main experiences: the **Student Experience (Public Facing)** and the **Admin Experience (Private Dashboard)**.

### 1. The Student Experience

When students visit the website, they are presented with a clean, professional, and easy-to-navigate interface.

*   **Homepage & Featured Content:** The homepage highlights the core value of the platform and showcases top-rated "Featured Courses" and "Featured Resources" so students can immediately find the most important materials.
*   **Browsing Courses:** Students can navigate to the `/courses` page to view a complete catalog of available educational courses. They can see the course level (Beginner to Advanced), the average rating, and the price.
*   **Enrolling via WhatsApp:** When a student decides to take a course, they click the "Enroll" button. This seamlessly opens a pre-filled WhatsApp message directed to the administrative team, making the enrollment process highly personal and frictionless.
*   **Free Resources:** On the `/resources` page, students can access and download free study materials. This includes PDF notes, guess papers, and exam solutions, categorized neatly for easy searching.
*   **Responsive Design:** The entire website is optimized for all devices, ensuring students can study from their mobile phones, tablets, or desktop computers.

### 2. The Admin Experience (Content Management)

To keep the platform updated without needing to write code, there is a fully functional, secure Admin Portal located at `/admin`.

*   **Secure Authentication:** The admin must log in using authorized credentials. This ensures that only authorized personnel can modify the website's content.
*   **Dashboard Overview:** Once logged in, the admin sees a comprehensive dashboard providing analytics on the current content distribution (e.g., how many courses and resources are currently active).
*   **Content Management (CRUD Operations):**
    *   **Courses:** The admin can dynamically add new courses, upload course cover images directly to the cloud, set pricing, define the difficulty level, and toggle whether the course should be "Featured" on the main homepage. Existing courses can be edited or deleted at any time.
    *   **Resources:** Similar to courses, the admin can upload PDF files or other study documents. They can create custom categories (like "Math", "Physics", "Past Papers") to organize the files and feature the most important ones.
    *   **Videos:** The admin can add links to YouTube video lessons, and the system will automatically parse and display them on the platform.
*   **Real-time Updates:** Whenever the admin makes a change (like adding a new course or updating a PDF), the website immediately updates for all students without requiring a page refresh or a new deployment.

---

### Core Workflows

1. **Adding a New Resource:**
   Admin logs in -> Clicks "Resources" tab -> Clicks "Add New" -> Uploads the PDF document -> Sets the Title and Category -> Clicks Save. The resource is instantly available for students to download.

2. **Student Enrollment:**
   Student browses courses -> Finds a course they like -> Clicks "Enroll" -> WhatsApp opens with a message like *"Hey, I want to enroll in the [Course Name] course."* -> Admin team responds and completes the enrollment.
