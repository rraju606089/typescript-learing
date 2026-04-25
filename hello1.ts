//String
let myName:String ="Steam";
let myClz:String ="IIT";
console.log("i am "+myName+" from " +myClz);
//number 
let myProjectTeam:number=10;
let myProjectExecutionTime:number=5.5;

//boolean
let isProjectCompleted: boolean = false;
let isProjectInDevelopment: boolean = true;

//undefind
let projectCompletionDate:(undefined | string ) = undefined;
projectCompletionDate = "10-12-2020";
console.log("project Completion Date : " + projectCompletionDate);

//any 
let storeAnyThing:any;
storeAnyThing = "i am learing TypeScript";
storeAnyThing = 3564;
storeAnyThing = true;
console.log("StoreAnyThing :" + storeAnyThing)

//array
let mySkills : string[] = ["html", "Css"]
let SkillProficiency : number[] = [1 ,2 ,3]
let mySkillsAndProficiency : (string | number)[] = [ "HTml" , 123 , "CSS" , 456];
console.log("mySkills" + mySkills);
console.log("SkillProficiency" + SkillProficiency);
console.log("My Skills And Proficiency " + mySkillsAndProficiency);

mySkills.push("TypeScript");// adding one at a last
SkillProficiency.push(8);
mySkillsAndProficiency.pop(); // removed at a last 
console.log("after modification - my skills :" + mySkills );
console.log("after modification - my Skills Proficiency :" + SkillProficiency );
console.log("after modification - my skills and proficiency :" + mySkillsAndProficiency);

// tuple
let interviewDetails : [string,number][] =[
    ["Goodle" ,450],
    ["Amazon" , 60]
]
console.log("Details :" +interviewDetails);

interviewDetails.map((interview) => {
    console.log(interview);
    let [companyName,Duration]=interview;
    console.log( +companyName);
    console.log( +Duration);
})

//Object
let projectDetails: {
    projectName: string,
    projectDescription: string,
    teamSize: number,
    isCompleted: boolean
} = {
    projectName: 'AI Resume Builder',
    projectDescription: 'An AI-powered resume builder that helps users create professional resumes quickly and easily.',
    teamSize: 10,
    isCompleted: true
};

console.log("Project Details: ", projectDetails);


//enums
enum ProjectStatus {
    inProgress = "Project is in Progress",
    complete = "Project is Completed",
    onHold = "Project is On Hold"
}

console.log("What is the Project Status?")
console.log(ProjectStatus.inProgress);
let projectStatus = ProjectStatus.inProgress;
if (projectStatus === "Project is in Progress") {
    console.log("Project is being delayed");
}


//interface
interface StudentDetails {
    studentName: string,
    studentRollNo: number
}
let a: StudentDetails = { studentName: "Jashwanth", studentRollNo: 1 }

interface ProjectDetailsInterface {
    ProjectFullName: string,
    ProjectFullDescription: string,
    ProjectStack: string[],
    projectFeatures: string[],
    projectTeamSize?: number //optional property
}
console.log("Student Details: ", a);
let myProject: ProjectDetailsInterface = {
    ProjectFullName: "AI Resume Builder",
    ProjectFullDescription: "An AI-powered resume builder that helps users create professional resumes quickly and easily.",
    ProjectStack: ["GEMINI AI API", "HTML", "CSS", "JavaScript", "TypeScript", "Node.js"],
    projectFeatures: ["Resume Parsing", "Template Selection", "Real-time Collaboration"]
}

console.log("My Project: ", myProject);

//functions
function addTwoNumbers(a: number, b: number): number {
    return a + b;
}

console.log("Addition of 2 and 3 is: " + addTwoNumbers(2, 3));
console.log("Addition of 2 and 3 is: " + addTwoNumbers(5, 4));
function Intro(name: string, clz: string, studyingIn: number): number {
    console.log("I am " + name + " from " + clz + " studying in " + studyingIn + " year.");
    return 1;
}

//try and catch
function Trail(raiseError: boolean): void {
    try {
        if (raiseError) {
            throw new Error("An error occurred");
        }
        else {
            console.log("No Error");
        }
    } catch (ex) {
        console.log('Error Caught:', ex);
    }
}
Trail(false);
Trail(true);
