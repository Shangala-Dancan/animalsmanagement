

function Dashboard(){
    const stats=[
        {title:"Total Cows",value:25,bg:"primary"},
        {title:"Healthy Cows",value:20,bg:"success"},
        {title:"sick cows",value:5,bg:"danger"},
        {title:"Milk production l/Day",value:"300",bg:"info"}
    ]
    return(
        <div className="container-fluid mt-4">
            <h1 className="mb-4">Dashboard</h1>
            <div className="row">
                {stats.map((stat,index)=>(
                    <div className="col-md-3 mb-3">
                        <div className={`card text-white bg-${stat.bg} h-100`}>
                            <div className="card-body">
                                <h5 className="card-title">{stat.title}</h5>
                                <h2 className="card-text">{stat.value}</h2>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
             {/* Quick Actions */}
      <div className="mt-4">
        <h4>Quick Actions</h4>
        <div className="d-flex gap-2 flex-wrap">
          <button className="btn btn-success">Add New Cow</button>
          <button className="btn btn-primary">View Cow List</button>
          <button className="btn btn-warning">Update Cow Info</button>
        </div>
      </div>

      {/* Placeholder for Table or Chart */}
      <div className="mt-5">
        <h4>Recent Activity / Milk Production Chart</h4>
        <div className="card p-4">
          <p className="text-muted"></p>
        </div>
      </div>
            
        </div>
    )
}
export default Dashboard