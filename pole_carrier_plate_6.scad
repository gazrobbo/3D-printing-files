// Gutter vacuum pole carrier - 6-pocket plate (print TWO, they are identical)
// Six snap-in pockets in a ring, no centre socket or connecting tube.
// Print flat on the bed. PETG recommended.
// Bambu A1 mini bed = 180 x 180 mm; plate is ~171 mm across with these defaults (tight fit!).

// ---- Pole pockets ----
pipe_d    = 51;        // pole outside diameter
clearance = 0;         // 0 worked best in round 2 tests
wall      = 4;         // wall around each pocket
opening   = 44;        // mouth width: 44 chosen from fit tests
lead_in   = 3;         // mouth flare to guide the pipe in
n         = 6;         // number of pockets
web       = 5;         // material between neighbouring pockets (smaller = more compact plate)
plate_t   = 10;        // plate thickness
centre_hole_d = 12;     // centre hole for cord / carabiner / bolt (0 = no hole)

// ---- Embossed label on the top face (below the centre hole) ----
label_text = str(n, " x ", pipe_d, "mm");   // e.g. "6 x 51mm"
label_font = "Roboto:style=Bold";           // install Roboto, or OpenSCAD falls back to a default font
label_size = 7;                              // text size in mm
label_h    = 0.8;                           // how far the text is raised (0 = no label)
corner_r  = 3;         // outer corner rounding (plan view)

// ---- Edge rounding (top and bottom edges, outside and around the pockets) ----
edge_r_top = 1.5;      // radius of the rounded top edges
edge_r_bot = 1.0;      // radius of the rounded bottom edges (keep small for bed grip)
edge_steps = 8;        // smoothness of the rounding (more = smoother, slower render)

$fn = 128;

// ---- Derived ----
pocket_d = pipe_d + clearance;
outer_d  = pocket_d + 2*wall;
ring_r   = (pocket_d + web) / (2*sin(180/n)); // pocket centres spaced so 'web' mm remains between them
x_tip    = sqrt(pow(pocket_d/2,2) - pow(opening/2,2));  // where the lips start

// Mouth is cut along +X from the pocket centre, with a gentle flare
module slot2d() {
    Lo = outer_d/2 + 2;
    polygon([
        [0, -opening/2], [x_tip, -opening/2],
        [Lo, -opening/2 - lead_in],
        [Lo,  opening/2 + lead_in],
        [x_tip,  opening/2], [0, opening/2]
    ]);
}

module pocket_cut2d() {
    // round the sharp lip corners of the cut
    offset(r=1.5) offset(delta=-1.5)
        union() { circle(d=pocket_d); slot2d(); }
}

module plate2d() {
    difference() {
        offset(r=corner_r) offset(delta=-corner_r)
            union() {
                circle(r=ring_r);
                for (i=[0:n-1]) rotate(i*360/n) translate([ring_r,0]) circle(d=outer_d);
            }
        for (i=[0:n-1]) rotate(i*360/n) translate([ring_r,0]) pocket_cut2d();
        if (centre_hole_d > 0) circle(d=centre_hole_d);
    }
}

// Plate with rounded top and bottom edges, built from thin stacked slices.
// The 2D shape (outline AND pocket edges) is shrunk slightly toward each face.
module rounded_plate() {
    // bottom edge: starts small at the bed, grows to full size by z = edge_r_bot
    for (k = [0:edge_steps-1]) {
        z0 = k * edge_r_bot / edge_steps;
        z1 = (k+1) * edge_r_bot / edge_steps;
        zm = (z0 + z1) / 2;
        inset = edge_r_bot - sqrt(pow(edge_r_bot,2) - pow(edge_r_bot - zm,2));
        translate([0,0,z0]) linear_extrude(z1 - z0)
            offset(delta=-inset) plate2d();
    }
    // straight middle section
    translate([0,0,edge_r_bot])
        linear_extrude(plate_t - edge_r_bot - edge_r_top) plate2d();
    // top edge: full size at the start, shrinking toward the top face
    for (k = [0:edge_steps-1]) {
        h0 = k * edge_r_top / edge_steps;
        h1 = (k+1) * edge_r_top / edge_steps;
        hm = (h0 + h1) / 2;
        inset = edge_r_top - sqrt(pow(edge_r_top,2) - pow(hm,2));
        translate([0,0,plate_t - edge_r_top + h0]) linear_extrude(h1 - h0)
            offset(delta=-inset) plate2d();
    }
}

rounded_plate();

// Raised label sitting on the flat top face, below the centre hole
if (label_h > 0)
    translate([0, -(centre_hole_d/2 + 2.5 + label_size/2), plate_t - 0.01])
        linear_extrude(label_h + 0.01)
            text(label_text, size=label_size, font=label_font,
                 halign="center", valign="center");

echo(str("Plate width approx: ", 2*(ring_r + outer_d/2), " mm"));
