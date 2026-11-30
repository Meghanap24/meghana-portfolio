export const LINKS={github:"https://github.com/Meghanap24",linkedin:"https://www.linkedin.com/in/meghana-reddy-pothula",email:"meghanapothula.3@gmail.com",resume:"Meghana_Reddy_Pothula_resume.pdf"};

export const SKILLS=[
["Languages",["Java","Python","JavaScript","SQL","C","C++","Rust","Go","XML"]],
["Backend & Architecture",["Spring Boot","Spring MVC","REST APIs","Microservices","JPA/Hibernate","JDBC","Event-Driven Architecture","System Design","Multithreading","Spring Security","OAuth 2.0"]],
["Cloud & Infrastructure",["AWS (EC2, S3, Lambda, API Gateway, SNS, SQS, CloudWatch)","Docker","Kubernetes","Terraform","Linux/Unix"]],
["Messaging & Data",["Apache Kafka","RabbitMQ","PostgreSQL","MySQL","MongoDB","Redis","OpenSearch"]],
["DevOps & Observability",["Jenkins","Maven","Git","CI/CD","Structured Logging","Monitoring","Metrics","Incident Response","Root Cause Analysis"]],
["Testing & Engineering",["JUnit 5","Mockito","Postman","Unit/Integration Testing","Code Reviews","Design Reviews","Agile/Scrum","Production Support"]]];

export const JOBS=[
{role:"Software Development Engineer",co:"PNC Financial Services",loc:"Plano, TX",dates:"Mar 2026 – Present",pts:[
"Engineered distributed Java/Spring Boot microservices for digital banking and transaction workflows processing 50K+ transactions per day.",
"Architected event-driven integrations with Apache Kafka for asynchronous transaction processing and resilient service communication.",
"Optimized SQL queries and service interactions, cutting average response time by ~20% on frequently used API workflows.",
"Drove quality through TDD and design/code reviews, reaching 85% test coverage on new components with JUnit 5 and Mockito.",
"Enabled containerized deployments with Docker and Kubernetes and contributed to CI/CD pipelines.",
"Launched an Ops Bot integrated with 5+ internal services, automating diagnostics for 100+ monthly on-call tickets and reducing triage time by 40%.",
"Automated incident response with Bash and Python, reducing MTTR by 60% and preventing repeat outages through RCA."]},
{role:"Java Software Developer",co:"UnitedHealth Group (Optum)",loc:"Eden Prairie, MN",dates:"Jul 2025 – Feb 2026",pts:[
"Built Spring Boot microservices supporting healthcare workflows processing 20K+ requests per day.",
"Designed 5+ REST APIs and service integrations for reliable data exchange across downstream systems.",
"Used RabbitMQ to decouple 4+ service workflows and improve reliability of data-intensive processing.",
"Improved reporting-query performance by ~25% by optimizing JPA/Hibernate and SQL data access.",
"Accelerated CI/CD execution by 30% via migration to JUnit 5 and parallel test execution.",
"Supported Jenkins/Maven pipelines and resolved 15+ production incidents through log and failure analysis."]},
{role:"Java Full Stack Developer",co:"HCL Technologies",loc:"India",dates:"May 2021 – Jun 2023",pts:[
"Delivered 5+ REST APIs as modular Java/Spring Boot backend services.",
"Improved frequently used database queries by ~15% across JDBC, JPA/Hibernate, SQL and stored procedures.",
"Refactored 3+ monolithic components into Spring Boot microservices for better modularity and deployment.",
"Built multithreaded Java workflows for concurrent processing under parallel workloads.",
"Maintained 80%+ test coverage with JUnit 5 and Mockito; resolved 20+ production defects."]}];

export const PROJECTS=[
{name:"Concurrent API Reliability & Load Testing Tool",stack:["Java","Multithreading","HTTP","Maven","CSV"],desc:"Concurrent load-testing utility built on ExecutorService that generates parallel HTTP requests to evaluate API behavior under increasing workloads. Measures latency, throughput, success rates, timeouts and failures with configurable thread pools, and produces structured reports to surface performance and reliability degradation before release."},
{name:"UCM Student Assist Chatbot",stack:["Python","Rasa","FastAPI","JavaScript","HTML"],desc:"AI-powered university support chatbot using Rasa and FastAPI that automates answers to common student queries and gives real-time access to university information."}];

export const EDU=[
{deg:"M.S. in Computer Science",sch:"University of Central Missouri, Lee’s Summit, MO",d:"Aug 2023 – May 2025",c:"Advanced Algorithms, Advanced Operating Systems, Cloud Computing, Database Systems"},
{deg:"B.Tech in Information Technology",sch:"Kakatiya Institute of Technology and Science, Warangal, India",d:"Aug 2018 – May 2022",c:"Data Structures & Algorithms, OOP, Database Management Systems, Computer Networks"}];

export const CERTS=["AWS Certified Developer – Associate","Data Analysis using Python – IBM"];
export const STATS=[["50K+","daily transactions served"],["60%","MTTR reduction"],["85%","test coverage on new code"],["3+","years of experience"]];
export const IC={clock:["M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0","M12 7v5l3 2"],search:["M11 4a7 7 0 1 0 0 14a7 7 0 0 0 0-14z","M21 21l-4.3-4.3"],shield:["M12 3l8 3v6c0 5-3.5 8-8 9c-4.5-1-8-4-8-9V6z","M9 12l2 2l4-4"],pipe:["M20 11a8 8 0 0 0-14.9-3M4 4v4h4","M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"],db:["M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3s-3.6 3-8 3s-8-1.3-8-3z","M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6","M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"],bolt:["M13 2L4 14h7l-1 8l9-12h-7z"],check:["M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0","M8 12l3 3l5-6"]};
export const IMPACT=[["−60%","Mean time to resolution (MTTR)","PNC Financial Services","Automated production support and incident response with Bash and Python, and prevented recurring outages through root cause analysis.","clock"],["−40%","Incident triage time","PNC Financial Services","Launched an Ops Bot integrated with 5+ internal services, automating log and diagnostic collection for 100+ monthly on-call tickets.","search"],["85%","Test coverage on new components","PNC Financial Services","Reached 85% coverage through TDD, design reviews and code reviews, using JUnit 5 and Mockito.","shield"],["+30%","CI/CD pipeline execution","UnitedHealth Group (Optum)","Accelerated pipeline execution by migrating to JUnit 5 and running tests in parallel.","pipe"],["~+25%","Reporting-query performance","UnitedHealth Group (Optum)","Improved performance by approximately 25% by optimizing JPA/Hibernate and SQL data-access components.","db"],["~−20%","API response time","PNC Financial Services","Reduced average response time by approximately 20% for frequently used API workflows by optimizing SQL queries and service interactions.","bolt"],["~+15%","Frequently used DB queries","HCL Technologies","Improved performance by approximately 15% across JDBC, JPA/Hibernate, SQL and stored procedures.","db"],["80%+","Test coverage","HCL Technologies","Maintained 80%+ coverage with JUnit 5 and Mockito unit and integration testing.","check"]];
export const TECH={"PNC Financial Services":["Java","Spring Boot","Kafka","Docker","Kubernetes","SQL","Python","Bash","JUnit 5","Mockito"],"UnitedHealth Group (Optum)":["Spring Boot","RabbitMQ","JPA/Hibernate","SQL","JUnit 5","Jenkins","Maven"],"HCL Technologies":["Java","Spring Boot","JDBC","JPA/Hibernate","SQL","JUnit 5","Mockito"]};

export const NAV=[["top","Home","⌂"],["about","About Me","◉"],["experience","Experience","⏱"],["skills","Technical Skills","◈"],["projects","Projects","▶"],["education","Education","✎"],["certifications","Certifications","✓"],["contact","Contact","✉"]];
export const DV=import.meta.env.BASE_URL+"devicon/";
export const DEV={"Java":"java/java-original","Python":"python/python-original","JavaScript":"javascript/javascript-original","C":"c/c-original","C++":"cplusplus/cplusplus-original","Rust":"rust/rust-original","Go":"go/go-original","Spring Boot":"spring/spring-original","Docker":"docker/docker-original","Kubernetes":"kubernetes/kubernetes-original","Terraform":"terraform/terraform-original","Linux/Unix":"linux/linux-original","Jenkins":"jenkins/jenkins-original","Maven":"maven/maven-original","Git":"git/git-original","Apache Kafka":"apachekafka/apachekafka-original","RabbitMQ":"rabbitmq/rabbitmq-original","PostgreSQL":"postgresql/postgresql-original","MySQL":"mysql/mysql-original","MongoDB":"mongodb/mongodb-original","Redis":"redis/redis-original","Postman":"postman/postman-original","AWS":"amazonwebservices/amazonwebservices-original-wordmark"};
export const CORE=[["Java"],["Spring Boot"],["AWS"],["Kafka"],["Docker"],["Kubernetes"],["SQL"],["CI/CD"]];
export const CI={"Java":["M10 2v2","M14 2v2","M6 2v2","M16 8h1a4 4 0 1 1 0 8h-1","M4 8h12v9a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"],"Spring Boot":["M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z","M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"],"AWS":["M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"],"Kafka":["M22 12h-4l-3 9L9 3l-3 9H2"],"Docker":["M21 8l-9-5-9 5v8l9 5 9-5z","M3.3 7L12 12l8.7-5","M12 22V12"],"Kubernetes":["M12 3v6","M12 15v6","M4.2 7.5l5.2 3","M14.6 13.5l5.2 3","M4.2 16.5l5.2-3","M14.6 10.5l5.2-3","M9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0"],"SQL":IC.db,"CI/CD":IC.pipe};
export const TAGS=["↓ Reduced · faster recovery","↓ Reduced · faster triage","✓ Achieved · new components","↑ Faster · pipeline runs","↑ ~Faster · reporting queries","↓ ~Lower · API response time","↑ ~Faster · DB queries","✓ Maintained"];
export const PHOTO:string="";
export const CERT_LINKS={};
