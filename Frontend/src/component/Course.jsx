const course =() =>{
    const CourseList =[
        { CId:1, CourseName:"Java Script"},
        { CId:2, CourseName:"Mern"},
        { CId:3, CourseName:"Java"},
    ]
    return(
        <div>
{CourseList.map(course) =>(
    <button key={course.CId} onClick={()=>handleClick(course.CId)}>{course.CourseName}</button>
)}
        </div>
    )
}
export default Course