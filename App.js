import 'bootstrap/dist/css/bootstrap.min.css';
import { Button, TextField, Card, CardContent } from '@mui/material';

function App() {
  return (
    <div className="container mt-4">

      {/* ================= EXPERIMENT 1 ================= */}
      <h2 className="text-center mb-4">Experiment 1 - Bootstrap Form</h2>
      <div className="card p-3 mt-3">
        <input className="form-control" placeholder="Enter name" />
        <button className="btn btn-primary mt-3">Submit</button>
      </div>

      <hr className="my-5" />

      {/* ================= EXPERIMENT 2 ================= */}
      <h2 className="text-center mb-4">Experiment 2 - Card Layout</h2>
      <div className="row">
        <div className="col-md-4">
          <div className="card p-3">Card 1</div>
        </div>
        <div className="col-md-4">
          <div className="card p-3">Card 2</div>
        </div>
      </div>

      <hr className="my-5" />

      {/* ================= EXPERIMENT 3 ================= */}
      <h2 className="text-center mb-4">Experiment 3 - Material UI</h2>
      <Card style={{ width: 300, margin: '20px auto' }}>
        <CardContent>
          <h4>Material UI Form</h4>
          <TextField label="Name" fullWidth margin="normal" />
          <Button variant="contained" fullWidth>
            Submit
          </Button>
        </CardContent>
      </Card>

      <hr className="my-5" />

      {/* ================= EXPERIMENT 4 ================= */}
      <h2 className="text-center mb-4">Experiment 4 - Navbar</h2>
      <nav className="navbar navbar-dark bg-dark">
        <span className="navbar-brand mb-0 h1">My App</span>
      </nav>

    </div>
  );
}

export default App;
