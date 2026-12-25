# Physics laboratory — first reference experiment

## Projectile Motion

Open the experiment at:

`/simulations/index.html?id=projectile-motion`

The experiment is integrated with the existing bilingual simulation shell and uses the repository's no-build HTML/CSS/JavaScript architecture.

### Physical model

The projectile is treated as a point mass in two dimensions. The state is `(x, y, vx, vy)), with positive (y) upward.

**Ideal model (air resistance disabled)**

- (a_x = 0)
- (a_y = -g)
- (x(t)=v_0cos(\theta)t)
- (y(t)=h_0+v_0\sin(\theta)t-\frac12gt^2)

**Quadratic air resistance (air resistance enabled)**

- (F_d=\frac12\rho C_d A v^2)
- Drag acts opposite to the instantaneous velocity.
- Acceleration is computed from the drag force divided by projectile mass, plus gravity.
- The coupled equations are integrated using a fixed-step fourth-order Runge–Kutta method (1/240 s); impact time is interpolated to the ground crossing.

### Model parameters and assumptions

- Air density: 1.225 kg/m³ (near sea-level reference value).
- Drag coefficient: 0.47 (sphere approximation; constant).
- Projectile: spherical point-mass approximation; no spin, lift, wind, changing air density or deformation.
- Gravity is adjustable and constant during one run.
- Ground is level; landing occurs at (y=0).
- The diagram is schematic and not to scale.

### Interaction and learning features

- Adjustable launch speed, angle, gravity, launch height, mass and frontal area.
- Launch, pause, fixed-step advance, reset and slow motion.
- Optional quadratic air resistance and velocity/gravity vectors.
- Live position, speed, predicted range, flight time and maximum height.
- Calculated horizontal-distance/time and height/time graphs.
- Observation log and CSV export of calculated trajectory samples.
- English and Nepali interface and learning content.

### Validation still required

- Run repository CI and syntax/data validation.
- Test the interaction and touch controls on iOS Safari and Android Chrome.
- Check keyboard navigation and screen-reader output.
- Review terminology and scientific explanation with a science teacher before marking this experiment classroom-ready.
