// =====================================================================
//  Torvio split pole clamp with GoPro mount - v11
//  Built from your pasted file. ONLY these three things changed:
//    1. Flange sticks out less (9.5 -> 8.0 mm past the bolt hole) and the
//       corners are R3 (was R2.5). Bolt hole, nut pocket, slit, flange
//       width, GoPro mount: untouched.
//    2. Torvio lockup (from the Project brand file, built into the bottom
//       of this file, no extra file needed) above the size text, which is
//       smaller (8 -> 5.5 mm).
//    3. 24 shallow grip ribs (0.2 mm) inside the bore. The bore stays
//       inner_diameter and the outside stays the same.
//  v4: fixed - v3 only produced the ribs where a flange or the GoPro pad
//      pokes into the bore (6 of 24). The ribs are now part of the body.
//  v5: NEW hinge option. Set hinge_enable = true and the left flange is
//      replaced by a bolt-through hinge (3 knuckles, M5 x 16 button screw +
//      M5 nut in a hex recess, same recess as the flange). With
//      hinge_enable = false the clamp is exactly v4.
//  v6: flange end edges (top and bottom, where the end face meets the top and
//      bottom faces) now have flange_end_radius = 8 (was 1). Set 0 for the old
//      shape. The bottom curve is steeper than 45 degrees for its first 2.3 mm,
//      so turn on support for the two flange ends (build plate only).
//  v7: hinge knuckle is now 14.5 mm by default (2.25 mm wall round the head
//      recess, hinge side reaches the same 44 mm as the flange). The four places
//      where the hinge block meets the ring now have a proper fillet
//      (hinge_fillet_radius, default 6), including the sockets that wrap the
//      other half's knuckle, which had a sharp corner in v5 and v6.
//  v8: round recess for the screw head on each flange, on the face opposite the
//      nut (flange_head_d 10 mm, flange_head_depth 0.5 mm, 0 = none).
//  v9: that recess is now 1.0 mm deep.
//  v10: the long top and bottom edges of the flange (front view, along its
//      length) are now R3, the same as the end corners (flange_edge_radius = 3).
//      The flange, its R8 end and the fillet where it meets the ring are built
//      as one smooth shape so the R3 edge runs into the ring with no step.
//  v11: removed the step line where the flange meets the ring. The R3 edge now
//      tapers smoothly down to the ring's own edge radius over the last
//      flange_edge_taper mm before the ring, so it meets the ring rim flush.
//  Built so there are no seams: the lockup and text sink into the wall, the
//  ribs are left standing when the bore is cut (one cut, no join), and the
//  flange runs through the bore wall before the bore is cut.
// =====================================================================

/* [Clamp Collar] */
inner_diameter = 51;        // [10:0.5:120]
wall_thickness = 4;         // [2:0.5:12]
collar_height  = 22;        // [8:0.5:60]

/* [Clamping Flanges - M5] */
flange_length    = 15;      // [8:0.5:30]  sets the bolt hole position (unchanged)
flange_reach     = 8.0;     // [5:0.1:12]  how far the flange extends past the bolt hole (was 9.5). The hex pocket and bolt head must stay on the flat end face: reach - corner_radius must be at least 5.0. The console warns if not
flange_width     = 17;      // [10:0.5:30] raised automatically if too thin for the nut pocket
flange_end_radius = 8;      // [0:0.5:11]  radius of the flange end edges, top and bottom (max 11 = half the height; 0 = old square-ish end)
clamp_screw_d    = 5.5;     // [2.5:0.1:8]  M5 clearance hole
nut_trap         = true;    // [true,false]
nut_side         = -1;      // [-1:Bottom (-Y GoPro side), 1:Top (+Y text side)]  face the nut pocket is on
flange_head_depth = 1.0;    // [0:0.1:3]    depth of the round recess for the screw head, on the face opposite the nut (0 = none)
flange_head_d    = 10.0;    // [8:0.1:14]   its diameter (9.5 mm button head + 0.5), same as the hinge recess
nut_size         = 8.4;     // [5:0.1:14]  pocket flat-to-flat (M5 nut is 8 mm)
nut_depth        = 4.8;     // [1.5:0.1:8] thickness of a plain M5 nut - measure yours
nut_backing      = 2.0;     // [1:0.5:4]   minimum material between slit and nut pocket
corner_radius    = 3;       // [1:0.5:7]

/* [Split] */
split_gap = 2.0;            // [0.5:0.5:4]

/* [Edge softening] */
ring_edge_radius    = 1.0;  // [0:0.5:2]  rounds ring, pad and fillet edges
flange_edge_radius  = 3.0;  // [0:0.5:5]  radius of the flange's long top and bottom edges. 3 = same as corner_radius, so every flange edge matches (hinge block edges use ring_edge_radius)
flange_edge_taper   = 7.0;  // [0:1:12]  length over which the flange edge radius tapers to the ring's edge radius at the ring (removes the join line)
fillet_radius       = 3.0;  // [0:0.5:8]  blends flanges into the ring (auto-limited to clear the bolt head)
gopro_fillet_radius = 3.0;  // [0:0.5:8]  blends GoPro pad into the ring (0 = off)

/* [Grip ribs] */
rib_height     = 0.2;       // [0:0.05:0.6] how far each rib stands inside the bore (one layer). 0 = no ribs
rib_count      = 24;        // [8:2:48]     even number, so none lands on the slit
rib_tip_width  = 0.6;       // [0.4:0.1:2]
rib_base_width = 1.6;       // [0.8:0.1:3]

/* [Torvio branding] */
brand_enable = true;        // [true,false]
brand_width  = 36;          // [36:0.5:50] lockup width; 36 is the smallest that prints cleanly with a 0.4 mm nozzle
brand_gap    = 1.8;         // [1:0.1:5]   gap between the lockup and the size text
brand_raise  = 0.8;         // [0.4:0.1:2] how far the lockup stands proud of the ring

/* [Embossed Text] */
text_enable  = true;        // [true,false]
text_size    = 5.5;         // [3.6:0.1:14] height of the digits in mm (was 8, smaller to fit the lockup above)
text_height  = 0.8;         // [0.4:0.1:2] how far the text stands proud of the ring
text_pitch   = 4.8;         // [3:0.1:14]  digit-to-digit spacing, increase if letters touch
text_font    = "Roboto:style=Bold";

/* [Hinge (replaces the left flange)] */
hinge_enable     = false;   // [true,false] true = hinge on the left instead of the second flange
hinge_boss_d     = 14.5;    // [10:0.1:18]  knuckle diameter (14.5 leaves a 2.25 mm wall round the head recess and makes the hinge side reach 44 mm, same as the flange)
hinge_end_h      = 7.0;     // [5:0.1:9]    height of the two end knuckles (they belong to the upper half)
hinge_gap_z      = 0.4;     // [0.3:0.05:0.6] up/down gap between knuckles
hinge_clear      = 0.4;     // [0.3:0.05:0.6] sideways clearance round the knuckle
hinge_cheek      = 1.6;     // [1.2:0.1:3]  wall of the socket that wraps the other half's knuckle
hinge_fillet_radius = 6;    // [0:0.5:9]    rounding where the hinge block meets the ring (0 = none)
hinge_screw_len  = 16;      // M5 button screw length (your 16 mm screws)
hinge_hole_end   = 5.2;     // shank hole in the end knuckles: tight, so the screw turns with them
hinge_hole_mid   = 5.6;     // shank hole in the middle knuckle: loose, so it swings freely
hinge_head_d     = 10.0;    // round recess for the button head (9.5 head + 0.5)
hinge_head_depth = 5.0;     // depth of that recess. The nut sits in a hex recess in the bottom knuckle,
                            // using the same nut_size and nut_depth as the flange

/* [GoPro Mount] */
gopro_enable     = true;    // [true,false]
gopro_base_h     = 3.5;
gopro_leg_h      = 15;
gopro_base_w     = 22;
gopro_nut_size   = 8.2;     // flat-to-flat of the hex nut
gopro_nut_depth  = 3.5;     // how deep the nut sits

/* [Quality] */
$fn = 96;

outer_d = inner_diameter + 2 * wall_thickness;
outer_r = outer_d / 2;
nut_af  = nut_size * 2 / sqrt(3);
gopro_nut_af = gopro_nut_size * 2 / sqrt(3);

// Hinge geometry
hinge_r   = hinge_boss_d / 2;
hinge_px  = -(outer_r + hinge_r - 2.0);                      // pin axis: knuckle overlaps the wall by 2 mm
hinge_zm0 = hinge_end_h + hinge_gap_z;                       // middle knuckle: bottom
hinge_zm1 = collar_height - hinge_end_h - hinge_gap_z;       // middle knuckle: top
hinge_tip = collar_height - hinge_head_depth - hinge_screw_len;   // height of the screw tip above the bottom face
if (hinge_enable && hinge_zm1 - hinge_zm0 < 3)
    echo("WARNING: the middle hinge knuckle is under 3 mm tall; reduce hinge_end_h");
if (hinge_enable && nut_depth - max(hinge_tip, 0) < 2.5)
    echo("WARNING: the screw is too short: under 2.5 mm of it reaches the nut; use a longer screw or a shallower hinge_head_depth");
if (hinge_enable && hinge_tip < -1)
    echo("WARNING: the screw sticks out of the bottom by", -hinge_tip, "mm");

// Screw / nut hole position (distance from the ring centre)
hole_x = outer_r + flange_length/2 - 1;

// Real flange length: flange_length plus the ring thickness,
// centred on the screw hole
flange_len = flange_length + wall_thickness;

// Real flange width: never thinner than the nut pocket needs
// (half slit + backing material + pocket depth)
flange_w = max(flange_width, 2 * (split_gap/2 + nut_backing + nut_depth + 0.2));

// Text shown on the ring, e.g. "51mm"
label = str(inner_diameter, "mm");

// Relative width of each character (1 = a digit), used for even spacing
function cw(c) = c == "m" ? 1.5 : c == "." ? 0.45 : 1;
// Distance (in digit pitches) from the first character's centre to character i's centre
function cum(i) = i <= 0 ? 0 : cum(i - 1) + (cw(label[i - 1]) + cw(label[i])) / 2;

// GoPro pad: 5 mm thick, centred 0.5 mm inside the ring surface,
// so its outer face sits 2 mm beyond the ring
pad_end = outer_r + 2;

// Flange fillets must end before the flat side face runs out AND before
// the bolt head / washer / nut pocket (10 mm minimum clearance diameter)
flange_flat_end = min(hole_x + flange_reach - corner_radius,
                      hole_x - max(nut_af, 10)/2 - 0.5);

// Flange inner end: well inside the bore, so it is cut away and the flat side
// faces run straight into the ring and fillets (no step or line at the join)
flange_x_in = inner_diameter/2 - 2.5;

// ---- front-face layout: Torvio lockup on top, size text underneath, centred on the collar
lockup_h  = 0.2532 * brand_width;                       // lockup height = 0.2532 x width
block_h   = (brand_enable ? lockup_h : 0)
          + ((brand_enable && text_enable) ? brand_gap : 0)
          + (text_enable ? text_size : 0);
block_z0  = (collar_height - block_h) / 2;
text_z0   = block_z0;                                   // baseline of the size text
lockup_zc = block_z0 + (text_enable ? text_size + brand_gap : 0) + lockup_h / 2;

// ---- console checks
if (brand_enable && brand_width < 36)
    echo("WARNING: Torvio lockup under 36 mm wide will not print cleanly with a 0.4 mm nozzle");
if (block_h > collar_height - 2*ring_edge_radius - 2)
    echo("WARNING: lockup + size text are taller than the collar allows; reduce text_size or brand_width");
if (nut_trap && max(nut_af/2, 4.75) + 0.1 > flange_reach - corner_radius)
    echo("WARNING: the flange is too short for the nut pocket / bolt head to sit on the flat face; raise flange_reach or lower corner_radius");

// ==================================================
module clamp_body() {
difference() {
    union() {
        // Main ring, all four circular edges rounded
        rounded_ring(outer_d, inner_diameter, collar_height, ring_edge_radius);

        // Right and left flanges (the inner end sits inside the bore and is cut away)
        translate([0, 0, collar_height/2]) rounded_flange();
        if (!hinge_enable) mirror([1, 0, 0]) translate([0, 0, collar_height/2]) rounded_flange();

        // Fillets where the flanges meet the ring
        if (fillet_radius > 0 && flange_end_radius <= 0)      // (smooth flanges carry their own fillet)
            for (mx = [0, 1]) if (!hinge_enable || mx == 0) mirror([mx, 0, 0])
                fillet_pair(flange_w/2, fillet_radius, flange_flat_end, ring_edge_radius);

        // Fillets where the hinge block meets the ring (left side), level by level
        if (hinge_enable && hinge_fillet_radius > 0) hinge_fillets();

        // Grip ribs: added to the body here, then the single bore cut below leaves them standing
        if (rib_height > 0) grip_ribs();

        // Embossed Torvio lockup and diameter text on the +Y side
        if (brand_enable) brand_lockup();
        if (text_enable) ring_text();

        // ===== 3-tab GoPro =====
        if (gopro_enable) {
            // Pad sunk into the ring, with rounded edges
            rounded_pad();

            // Fillets where the pad meets the ring (pad points towards -Y)
            if (gopro_fillet_radius > 0)
                rotate([0, 0, -90])
                    fillet_pair(gopro_base_w/2, gopro_fillet_radius, pad_end, ring_edge_radius);

            // Mount
            translate([0, -outer_r - 0.5, collar_height/2])
                rotate([90, 90, 0])
                    gopro_female();
        }
    }

    // Inner hole, with flared ends so the bore edges stay rounded, and the grip ribs left standing
    bore_cutter();

    // Hinge: clearance round the knuckles that belong to the other half
    if (hinge_enable) hinge_clearance_cuts();

    // Full diametral slit
    translate([0, 0, collar_height/2])
        cube([outer_d + flange_len*2 + 20, split_gap, collar_height + 2], center = true);

    // Screw holes + nut traps
    for (x = hinge_enable ? [1] : [-1, 1]) {
        translate([x * hole_x, 0, collar_height/2]) {
            rotate([90, 0, 0])
                cylinder(d = clamp_screw_d, h = flange_w + 4, center = true);
            if (nut_trap) {
                translate([0, nut_side * (flange_w/2 - nut_depth/2), 0])
                    rotate([90, 0, 0])
                        cylinder(d = nut_af, h = nut_depth + 0.4, $fn = 6, center = true);
            }
            // Round recess for the screw head, on the face opposite the nut
            if (flange_head_depth > 0)
                translate([0, -nut_side * (flange_w/2 + 0.25 - flange_head_depth/2), 0])
                    rotate([90, 0, 0])
                        cylinder(d = flange_head_d, h = flange_head_depth + 0.5, center = true, $fn = 96);
        }
    }
}

}

// ==================================================
// Final assembly: clamp body, plus the hinge knuckles and the screw / nut cuts
difference() {
    union() {
        clamp_body();
        if (hinge_enable) hinge_pieces();
    }
    if (hinge_enable) hinge_bolt_cuts();
}

// ==================================================
// Embossed text wrapped around the outside of the ring, centred on +Y,
// reading left to right when viewed from outside.
// Each character is placed separately so the text follows the curve,
// and spacing follows each character's width so any font looks even.
module ring_text() {
    n     = len(label);
    total = cum(n - 1);
    for (i = [0 : n - 1])
        rotate([0, 0, (cum(i) - total / 2) * text_pitch / outer_r * 180 / PI])
            translate([0, outer_r - 1, text_z0])
                rotate([90, 0, 180])
                    linear_extrude(height = 1 + text_height)
                        text(label[i], size = text_size, font = text_font,
                             halign = "center", valign = "baseline");
}

// ==================================================
// Ring made by spinning a rounded rectangle profile
module rounded_ring(od, id, h, e) {
    rotate_extrude()
        if (e > 0)
            offset(r = e) offset(delta = -e)
                translate([id/2, 0]) square([(od - id)/2, h]);
        else
            translate([id/2, 0]) square([(od - id)/2, h]);
}

// Vertical post with rounded top and bottom edges, centred on z = 0
module rounded_post(r, h, e) {
    translate([0, 0, -h/2])
        rotate_extrude()
            hull() {
                square([r - e, h]);
                translate([r - e, e])     circle(e);
                translate([r - e, h - e]) circle(e);
            }
}

// Flange (+X side, built in place; mirror it for the other side).
// Rounded vertical corners AND rounded top/bottom edges. The inner end starts
// inside the bore, the outer end is flange_reach past the bolt hole.
module rounded_flange() {
    e  = min(flange_edge_radius, corner_radius / 2);
    if (flange_end_radius > 0) smooth_flange(max(flange_edge_radius, 0.05));
    else {
        xa = flange_x_in + corner_radius;                 // post centres, inner end
        xb = hole_x + flange_reach - corner_radius;       // post centres, outer end
        hull() {
            for (x = [xa, xb])
                for (y = [-1, 1])
                    translate([x, y*(flange_w/2 - corner_radius), 0])
                        if (e > 0)
                            rounded_post(corner_radius, collar_height, e);
                        else
                            cylinder(r = corner_radius, h = collar_height, center = true);
        }
    }
}

// Grows its children by e in every direction with a sphere (rounds every edge by e)
module soft(e) {
    minkowski() { children(); sphere(r = e, $fn = 24); }
}

// Flange with every edge rounded: the long top and bottom edges and all the way
// round by flange_edge_radius e, the end edges (front view) by flange_end_radius,
// the vertical corners (top view) by corner_radius. The concave fillet that blends
// the flange into the ring is part of the same shape, so the rounded edge runs
// straight into the ring with no step or groove.
// How: the outline is shrunk by e, then grown back with a sphere of radius e.
// Growing a union of pieces is the same as growing each piece and joining them,
// so the fillet is cut into thin wedge pieces, each grown separately and joined.
module smooth_flange(e) {
    H   = collar_height;
    e1  = max(min(ring_edge_radius, e), 0.05);    // edge radius at the ring
    hwf = flange_w/2;
    Rmax = (flange_flat_end*flange_flat_end + hwf*hwf - outer_r*outer_r) / (2 * (outer_r - hwf));
    Re   = min(fillet_radius, Rmax);
    cxf  = (Re > 0) ? sqrt(pow(outer_r + Re, 2) - pow(hwf + Re, 2)) : flange_x_in + 5;   // where the fillet starts on the flange side
    xr   = cxf;                                   // taper finishes here (edge radius = e1)
    xt   = xr + flange_edge_taper;                // taper starts here (edge radius = e)
    // the flange: a convex loft from the R(e) section at xt to the R(e1) section at xr
    hull() {
        intersection() { flange_core(e);  translate([xt, -50, -50]) cube([200, 100, 100]); }
        intersection() { flange_core(e1); translate([-50, -50, -50]) cube([50 + xr, 100, 100]); }
    }
    // the concave fillet between the flange and the ring (both sides), edge radius e1
    if (Re > 0) {
        cyf = hwf + Re;
        ra  = Re + e1;                                           // the same arc on the shrunk outline
        a0  = -90;
        a1  = atan2(cyf, cxf) - 180;                             // points at the ring centre
        n   = 10;
        for (my = [0, 1]) mirror([0, my, 0])
            for (i = [0 : n - 1]) {
                p0 = [cxf + ra*cos(a0 + (a1 - a0)*i/n),       cyf + ra*sin(a0 + (a1 - a0)*i/n)];
                p1 = [cxf + ra*cos(a0 + (a1 - a0)*(i+1)/n),   cyf + ra*sin(a0 + (a1 - a0)*(i+1)/n)];
                soft(e1) linear_extrude(height = H - 2*e1, center = true) polygon([[0, 0], p0, p1]);
            }
    }
}

// The flange body (before the fillet) with all edges rounded by e
module flange_core(e) {
    H   = collar_height;
    xa  = flange_x_in + e;                        // core, inner end
    xb  = hole_x + flange_reach - e;              // core, outer end
    hw  = flange_w/2 - e;                         // core half width
    rc  = max(corner_radius - e, 0.05);           // plan corner radius of the core
    rr  = max(min(flange_end_radius, H/2) - e, 0.05);   // end radius of the core
    soft(e) intersection() {
        linear_extrude(height = H - 2*e, center = true)
            hull() {
                for (y = [-1, 1]) translate([xb - rc, y*(hw - rc)]) circle(r = rc, $fn = 48);
                translate([xa, -hw]) square([1, 2*hw]);
            }
        rotate([90, 0, 0]) linear_extrude(height = 2*hw, center = true)
            hull() {
                for (z = [-1, 1]) translate([xb - rr, z*(H/2 - e - rr)]) circle(r = rr, $fn = 96);
                translate([xa, -(H/2 - e)]) square([1, H - 2*e]);
            }
    }
}

// GoPro pad with its top and bottom side edges rounded
module rounded_pad() {
    e = ring_edge_radius;
    translate([0, -outer_r + 0.5, collar_height/2])
        rotate([90, 0, 0])
            linear_extrude(height = 5, center = true)
                if (e > 0)
                    offset(r = e) offset(delta = -e)
                        square([gopro_base_w, collar_height], center = true);
                else
                    square([gopro_base_w, collar_height], center = true);
}

// ==================================================
// Quarter-circle flare used to round the ends of cutters
function flare(e, z) = e - sqrt(max(0, e*e - pow(e - z, 2)));

// Vertical cylinder of radius R whose ends flare out by e
// along a quarter circle (spans z = -1 .. h+1)
module flared_cyl(R, h, e, n = 12) {
    if (e > 0)
        rotate_extrude()
            polygon(concat(
                [[0, -1], [R + e, -1]],
                [for (i = [0:n]) let(z = e*i/n)         [R + flare(e, z),     z]],
                [for (i = [0:n]) let(z = h - e + e*i/n) [R + flare(e, h - z), z]],
                [[R + e, h + 1], [0, h + 1]]
            ));
    else
        translate([0, 0, -1]) cylinder(r = R, h = h + 2);
}

// ==================================================
// Concave fillets for a feature sticking out of the ring along +X.
//   hw  = half width of the feature
//   R   = requested fillet radius
//   len = distance from the ring centre to where the fillet must end
//   e   = edge radius of the ring (fillet top/bottom edges follow it)
// Makes both corners (at +Y and -Y). Rotate or mirror it to place it elsewhere.
module fillet_pair(hw, R, len, e) {
    // Largest radius whose fillet still ends before 'len'
    Rmax = (len*len + hw*hw - outer_r*outer_r) / (2 * (outer_r - hw));
    Re   = min(R, Rmax);
    cx   = sqrt(pow(outer_r + Re, 2) - pow(hw + Re, 2));   // fillet circle centre x
    cy   = hw + Re;                                         // fillet circle centre y
    if (Re > 0)
        for (my = [0, 1]) mirror([0, my, 0])
            difference() {
                linear_extrude(height = collar_height)
                    polygon([[0, 0], [cx, hw], [cx, cy]]);
                translate([cx, cy, 0])
                    flared_cyl(Re, collar_height, e);
            }
}

// ==================================================
// Torvio lockup, raised on the front (+Y) of the ring.
// The artwork is projected straight on from the front, then cut to a thin
// shell that follows the ring: it stands brand_raise proud of the wall and
// sinks 1 mm into it, so it merges into the ring with no gap or line.
module brand_lockup() {
    intersection() {
        translate([0, 0, lockup_zc])
            rotate([90, 0, 180])
                linear_extrude(height = outer_r + brand_raise + 2)
                    scale(brand_width / 50) torvio_lockup_ref();
        difference() {
            cylinder(r = outer_r + brand_raise, h = collar_height);
            translate([0, 0, -1]) cylinder(r = outer_r - 1.0, h = collar_height + 2);
        }
    }
}

// ==================================================
// Bore cutter. The ribs (added to the body above) are subtracted from the
// cutter, so they are wall material left standing: one cut, no joins, and the
// bore diameter / outside diameter are not touched.
module bore_cutter() {
    difference() {
        flared_cyl(inner_diameter/2, collar_height, ring_edge_radius);
        if (rib_height > 0) grip_ribs();
    }
}

module grip_ribs() {
    for (k = [0 : rib_count - 1])
        rotate([0, 0, (k + 0.5) * 360 / rib_count])     // half a step off the slit
            one_rib();
}

// One rib: runs between the rounded bore edges and ramps down to nothing at
// both ends, so it blends into the rounded edge instead of ending in a step.
module one_rib() {
    r0 = inner_diameter / 2;
    z0 = ring_edge_radius;
    z1 = collar_height - ring_edge_radius;
    t  = 2 * rib_height;                                // ramp length
    hull() {
        translate([0, 0, z0 + t]) linear_extrude(height = z1 - z0 - 2*t) rib_profile(r0 - rib_height);
        translate([0, 0, z0])     linear_extrude(height = 0.01)           rib_profile(r0);
        translate([0, 0, z1 - 0.01]) linear_extrude(height = 0.01)        rib_profile(r0);
    }
}
module rib_profile(r_tip) {
    r0 = inner_diameter / 2;
    polygon([[r0 + 0.4, -rib_base_width/2], [r_tip, -rib_tip_width/2],
             [r_tip,     rib_tip_width/2], [r0 + 0.4,  rib_base_width/2]]);
}

// ==================================================
// HINGE (replaces the left flange)
// Three knuckles stacked on one pin: the two end knuckles belong to the upper
// (+Y) half, the middle one to the lower (-Y, GoPro) half. Each half has a
// socket that wraps the other half's knuckle with hinge_clear all round and
// hinge_gap_z above and below. The screw and nut are fitted after printing.

module hinge_post(r, e = ring_edge_radius) {              // full-height rounded post
    rounded_post(r, collar_height, e);
}
module hinge_slab(z0, z1) {                              // horizontal slab, big in x and y
    translate([-100, -100, z0]) cube([200, 200, z1 - z0]);
}
module hinge_halfspace(side) {                           // side +1: y >= half the slit, -1: y <= minus half the slit
    translate([-100, side > 0 ? split_gap/2 : -100 - split_gap/2, -1]) cube([200, 100, collar_height + 2]);
}

// Knuckle + lug that runs back into the ring wall on one side of the slit
module hinge_knuckle(side) {
    lr = (hinge_r - split_gap/2) / 2;
    translate([hinge_px, 0, collar_height/2]) hinge_post(hinge_r);      // the round knuckle, whole
    intersection() {                                                    // the lug stays on its own side of the slit
        hull() {
            translate([hinge_px, 0, collar_height/2]) hinge_post(hinge_r);
            translate([-outer_r + 2, side * (split_gap/2 + lr), collar_height/2]) hinge_post(lr);
        }
        hinge_halfspace(side);
    }
}

// Socket round the other half's knuckle (clearance disc removed)
module hinge_cheek(side) {
    ro = hinge_r + hinge_clear + hinge_cheek;
    difference() {
        intersection() {
            hull() {
                translate([hinge_px, 0, collar_height/2]) hinge_post(ro);
                translate([-outer_r + 3, side * (ro - 3), collar_height/2]) hinge_post(3);
            }
            hinge_halfspace(side);
        }
        translate([hinge_px, 0, -1]) cylinder(r = hinge_r + hinge_clear, h = collar_height + 2);
    }
}

module hinge_pieces() {
    difference() {
        union() {
            // upper half: the two end knuckles
            difference() {
                hinge_knuckle(+1);
                hinge_slab(hinge_end_h, collar_height - hinge_end_h);
            }
            // lower half: the middle knuckle
            intersection() {
                hinge_knuckle(-1);
                hinge_slab(hinge_zm0, hinge_zm1);
            }
            // lower half: sockets round the end knuckles
            difference() {
                hinge_cheek(-1);
                hinge_slab(hinge_end_h, collar_height - hinge_end_h);
            }
            // upper half: socket round the middle knuckle
            intersection() {
                hinge_cheek(+1);
                hinge_slab(hinge_zm0, hinge_zm1);
            }
        }
        // keep the bore clear
        translate([0, 0, -1]) cylinder(d = inner_diameter, h = collar_height + 2);
    }
}

// Fillets between the hinge block and the ring. The outline of the block is
// different at each level (the knuckle lug is narrower than the socket that wraps
// the other half's knuckle), so each fillet is built for its own level:
//   end levels   upper half: lug (half width hinge_r)      lower half: socket (half width ro)
//   middle level upper half: socket (half width ro)         lower half: lug (half width hinge_r)
module hinge_fillets() {
    ro = hinge_r + hinge_clear + hinge_cheek;
    mirror([1, 0, 0]) {
        // end levels
        intersection() { hinge_end_slabs(); hinge_side(+1); fillet_pair(hinge_r, hinge_fillet_radius, abs(hinge_px), ring_edge_radius); }
        intersection() { hinge_end_slabs(); hinge_side(-1); fillet_pair(ro,      hinge_fillet_radius, abs(hinge_px), ring_edge_radius); }
        // middle level
        intersection() { hinge_mid_slab();  hinge_side(+1); fillet_pair(ro,      hinge_fillet_radius, abs(hinge_px), ring_edge_radius); }
        intersection() { hinge_mid_slab();  hinge_side(-1); fillet_pair(hinge_r, hinge_fillet_radius, abs(hinge_px), ring_edge_radius); }
    }
}
module hinge_end_slabs() { hinge_slab(-2, hinge_end_h); hinge_slab(collar_height - hinge_end_h, collar_height + 2); }
module hinge_mid_slab()  { hinge_slab(hinge_zm0, hinge_zm1); }
module hinge_side(side)  { translate([-100, side > 0 ? 0 : -100, -3]) cube([200, 100, collar_height + 6]); }

// Cuts in the ring wall so it clears the knuckle that belongs to the other half
module hinge_clearance_cuts() {
    rc = hinge_r + hinge_clear;
    // lower half wall: clear of the upper half's end knuckles
    for (z = [[-1, hinge_zm0], [hinge_zm1, collar_height + 1]])
        translate([hinge_px, 0, z[0]])
            intersection() {
                cylinder(r = rc, h = z[1] - z[0]);
                translate([-50, -50, -1]) cube([100, 50, z[1] - z[0] + 2]);
            }
    // upper half wall: clear of the lower half's middle knuckle
    translate([hinge_px, 0, hinge_end_h])
        intersection() {
            cylinder(r = rc, h = collar_height - 2*hinge_end_h);
            translate([-50, 0, -1]) cube([100, 50, collar_height]);
        }
}

// Screw hole, round head recess (top) and hex nut recess (bottom)
module hinge_bolt_cuts() {
    translate([hinge_px, 0, 0]) {
        translate([0, 0, -1]) cylinder(d = hinge_hole_end, h = hinge_end_h + 1);
        translate([0, 0, collar_height - hinge_end_h]) cylinder(d = hinge_hole_end, h = hinge_end_h + 1);
        translate([0, 0, hinge_end_h - 0.01]) cylinder(d = hinge_hole_mid, h = collar_height - 2*hinge_end_h + 0.02);
        translate([0, 0, collar_height - hinge_head_depth]) cylinder(d = hinge_head_d, h = hinge_head_depth + 1);
        translate([0, 0, -1]) cylinder(d = nut_af, h = nut_depth + 1, $fn = 6);
    }
}

// ==================================================
// 3-tab GoPro female with hollow hex nut pocket
module gopro_female() {
    leg   = 3.0;
    gap   = 3.4;
    hole  = 5.5;
    tip   = 15;
    depth = 3*leg + 2*gap;

    difference() {
        union() {
            // Base
            translate([-gopro_base_w/2, -depth/2, 0])
                cube([gopro_base_w, depth, gopro_base_h]);

            // Three tabs
            for (i = [0:2]) {
                y = -depth/2 + leg/2 + i*(leg + gap);
                translate([0, y, gopro_base_h])
                    rotate([90, 0, 0])
                        linear_extrude(height = leg, center = true)
                            difference() {
                                hull() {
                                    square([gopro_base_w, 0.1], center = true);
                                    translate([0, gopro_leg_h - tip/2])
                                        circle(d = tip, $fn = 48);
                                }
                                translate([0, gopro_leg_h - tip/2])
                                    circle(d = hole, $fn = 32);
                            }
            }

            // Round boss that surrounds the nut pocket (solid, added)
            translate([0, depth/2 - leg/2, gopro_base_h + gopro_leg_h - tip/2])
                rotate([90, 0, 0])
                    translate([0, 0, -gopro_nut_depth/2])
                        cylinder(d = tip, h = gopro_nut_depth, center = true, $fn = 64);
        }

        // ===== Everything below is SUBTRACTED =====
        translate([0, depth/2 - leg/2, gopro_base_h + gopro_leg_h - tip/2])
            rotate([90, 0, 0]) {
                // Hollow hex cavity for the nut
                translate([0, 0, -gopro_nut_depth - 0.1])
                    cylinder(d = gopro_nut_af, h = gopro_nut_depth + 0.2, $fn = 6);

                // Screw clearance through the boss and outer tab
                translate([0, 0, -10])
                    cylinder(d = hole + 0.6, h = 10.5, $fn = 32);
            }
    }
}

// ==================================================
// Torvio lockup artwork, copied unchanged from the Project's brand/torvio_brand.scad
// (50.00 x 12.66 mm, centred on the origin). Built in, so no extra file is needed.
module torvio_lockup_ref() {
    polygon(points = [
        [-25,3.561], [-25,-3.561], [-24.994,-3.743], [-24.976,-3.923], [-24.947,-4.102], [-24.906,-4.278], [-24.853,-4.452], [-24.789,-4.621],
        [-24.714,-4.787], [-24.629,-4.946], [-24.533,-5.1], [-24.428,-5.248], [-24.313,-5.388], [-24.189,-5.52], [-24.056,-5.644], [-23.916,-5.759],
        [-23.769,-5.865], [-23.615,-5.96], [-23.455,-6.046], [-23.29,-6.12], [-23.12,-6.184], [-22.947,-6.237], [-22.77,-6.278], [-22.592,-6.308],
        [-22.411,-6.325], [-22.23,-6.331], [-15.107,-6.331], [-14.926,-6.325], [-14.746,-6.308], [-14.567,-6.278], [-14.39,-6.237], [-14.217,-6.184],
        [-14.047,-6.12], [-13.882,-6.046], [-13.722,-5.96], [-13.568,-5.865], [-13.421,-5.759], [-13.281,-5.644], [-13.149,-5.52], [-13.025,-5.388],
        [-12.91,-5.248], [-12.804,-5.1], [-12.708,-4.946], [-12.623,-4.787], [-12.548,-4.621], [-12.484,-4.452], [-12.432,-4.278], [-12.391,-4.102],
        [-12.361,-3.923], [-12.343,-3.743], [-12.337,-3.561], [-12.337,3.561], [-12.343,3.743], [-12.361,3.923], [-12.391,4.102], [-12.432,4.278],
        [-12.484,4.452], [-12.548,4.621], [-12.623,4.787], [-12.708,4.946], [-12.804,5.1], [-12.91,5.248], [-13.025,5.388], [-13.149,5.52],
        [-13.281,5.644], [-13.421,5.759], [-13.568,5.865], [-13.722,5.96], [-13.882,6.046], [-14.047,6.12], [-14.217,6.184], [-14.39,6.237],
        [-14.567,6.278], [-14.746,6.308], [-14.926,6.325], [-15.107,6.331], [-22.23,6.331], [-22.411,6.325], [-22.592,6.308], [-22.77,6.278],
        [-22.947,6.237], [-23.12,6.184], [-23.29,6.12], [-23.455,6.046], [-23.615,5.96], [-23.769,5.865], [-23.916,5.759], [-24.056,5.644],
        [-24.189,5.52], [-24.313,5.388], [-24.428,5.248], [-24.533,5.1], [-24.629,4.946], [-24.714,4.787], [-24.789,4.621], [-24.853,4.452],
        [-24.906,4.278], [-24.947,4.102], [-24.976,3.923], [-24.994,3.743], [-22.428,0.791], [-22.428,2.968], [-14.909,2.968], [-14.909,0.791],
        [-16.097,0.791], [-16.097,1.583], [-17.877,1.583], [-17.877,-3.364], [-19.46,-3.364], [-19.46,1.583], [-21.241,1.583], [-21.241,0.791],
        [-9.532,2.321], [-9.532,0.95], [-7.897,0.95], [-7.897,-2.744], [-7.894,-2.854], [-7.885,-2.96], [-7.871,-3.063], [-7.852,-3.162],
        [-7.827,-3.257], [-7.796,-3.349], [-7.76,-3.436], [-7.718,-3.52], [-7.67,-3.601], [-7.617,-3.677], [-7.559,-3.75], [-7.494,-3.819],
        [-7.426,-3.883], [-7.353,-3.942], [-7.278,-3.995], [-7.199,-4.042], [-7.117,-4.084], [-7.031,-4.12], [-6.942,-4.151], [-6.849,-4.176],
        [-6.754,-4.196], [-6.654,-4.21], [-6.552,-4.218], [-6.446,-4.221], [-4.599,-4.221], [-4.599,-2.849], [-5.865,-2.849], [-5.924,-2.846],
        [-5.978,-2.838], [-6.027,-2.824], [-6.07,-2.805], [-6.109,-2.78], [-6.142,-2.75], [-6.17,-2.714], [-6.194,-2.673], [-6.212,-2.627],
        [-6.224,-2.574], [-6.232,-2.517], [-6.235,-2.453], [-6.235,0.95], [-4.441,0.95], [-4.441,2.321], [-6.235,2.321], [-6.235,4.353],
        [-7.897,4.353], [-7.897,2.321], [-3.781,-0.844], [-3.781,-1.055], [-3.778,-1.229], [-3.769,-1.399], [-3.753,-1.564], [-3.731,-1.725],
        [-3.703,-1.882], [-3.669,-2.035], [-3.629,-2.183], [-3.582,-2.327], [-3.529,-2.467], [-3.47,-2.603], [-3.404,-2.735], [-3.333,-2.862],
        [-3.256,-2.985], [-3.174,-3.103], [-3.088,-3.216], [-2.997,-3.324], [-2.902,-3.427], [-2.802,-3.525], [-2.697,-3.618], [-2.588,-3.706],
        [-2.475,-3.79], [-2.356,-3.868], [-2.233,-3.941], [-2.106,-4.01], [-1.975,-4.073], [-1.841,-4.131], [-1.705,-4.183], [-1.565,-4.23],
        [-1.423,-4.271], [-1.278,-4.307], [-1.131,-4.337], [-0.98,-4.362], [-0.827,-4.381], [-0.672,-4.395], [-0.513,-4.403], [-0.352,-4.406],
        [-0.19,-4.403], [-0.032,-4.395], [0.124,-4.381], [0.277,-4.362], [0.427,-4.337], [0.575,-4.307], [0.72,-4.271], [0.862,-4.23],
        [1.001,-4.183], [1.138,-4.131], [1.271,-4.073], [1.403,-4.01], [1.53,-3.941], [1.653,-3.868], [1.771,-3.79], [1.885,-3.706],
        [1.994,-3.618], [2.098,-3.525], [2.198,-3.427], [2.294,-3.324], [2.384,-3.216], [2.471,-3.103], [2.552,-2.985], [2.629,-2.862],
        [2.701,-2.735], [2.766,-2.603], [2.825,-2.467], [2.878,-2.327], [2.925,-2.183], [2.966,-2.035], [3,-1.882], [3.028,-1.725],
        [3.05,-1.564], [3.065,-1.399], [3.075,-1.229], [3.078,-1.055], [3.078,-0.844], [3.075,-0.67], [3.065,-0.501], [3.05,-0.336],
        [3.028,-0.174], [3,-0.017], [2.966,0.135], [2.925,0.284], [2.878,0.428], [2.825,0.568], [2.766,0.704], [2.701,0.835],
        [2.629,0.963], [2.552,1.086], [2.471,1.204], [2.384,1.317], [2.294,1.425], [2.198,1.528], [2.098,1.626], [1.994,1.719],
        [1.885,1.807], [1.771,1.89], [1.653,1.969], [1.53,2.042], [1.403,2.11], [1.271,2.174], [1.138,2.231], [1.001,2.284],
        [0.862,2.33], [0.72,2.372], [0.575,2.407], [0.427,2.437], [0.277,2.462], [0.124,2.481], [-0.032,2.495], [-0.19,2.503],
        [-0.352,2.506], [-0.513,2.503], [-0.672,2.495], [-0.827,2.481], [-0.98,2.462], [-1.131,2.437], [-1.278,2.407], [-1.423,2.372],
        [-1.565,2.33], [-1.705,2.284], [-1.841,2.231], [-1.975,2.174], [-2.106,2.11], [-2.233,2.042], [-2.356,1.969], [-2.475,1.89],
        [-2.588,1.807], [-2.697,1.719], [-2.802,1.626], [-2.902,1.528], [-2.997,1.425], [-3.088,1.317], [-3.174,1.204], [-3.256,1.086],
        [-3.333,0.963], [-3.404,0.835], [-3.47,0.704], [-3.529,0.568], [-3.582,0.428], [-3.629,0.284], [-3.669,0.135], [-3.703,-0.017],
        [-3.731,-0.174], [-3.753,-0.336], [-3.769,-0.501], [-3.778,-0.67], [-2.119,-1.016], [-2.119,-0.884], [-2.116,-0.733], [-2.105,-0.588],
        [-2.088,-0.449], [-2.064,-0.316], [-2.032,-0.189], [-1.994,-0.068], [-1.949,0.048], [-1.896,0.157], [-1.837,0.26], [-1.771,0.357],
        [-1.698,0.449], [-1.618,0.534], [-1.533,0.613], [-1.444,0.685], [-1.351,0.751], [-1.255,0.809], [-1.155,0.861], [-1.051,0.905],
        [-0.943,0.943], [-0.832,0.974], [-0.718,0.998], [-0.599,1.015], [-0.477,1.025], [-0.352,1.029], [-0.224,1.025], [-0.1,1.015],
        [0.02,0.998], [0.136,0.974], [0.248,0.943], [0.356,0.905], [0.46,0.861], [0.56,0.809], [0.656,0.751], [0.748,0.685],
        [0.837,0.613], [0.921,0.534], [1,0.449], [1.072,0.357], [1.138,0.26], [1.196,0.157], [1.247,0.048], [1.292,-0.068],
        [1.33,-0.189], [1.361,-0.316], [1.385,-0.449], [1.402,-0.588], [1.412,-0.733], [1.416,-0.884], [1.416,-1.016], [1.412,-1.167],
        [1.402,-1.312], [1.384,-1.451], [1.36,-1.584], [1.329,-1.711], [1.29,-1.832], [1.245,-1.947], [1.193,-2.056], [1.134,-2.159],
        [1.068,-2.257], [0.995,-2.348], [0.915,-2.434], [0.829,-2.513], [0.74,-2.585], [0.647,-2.65], [0.551,-2.708], [0.451,-2.76],
        [0.347,-2.805], [0.24,-2.842], [0.129,-2.873], [0.014,-2.897], [-0.104,-2.915], [-0.226,-2.925], [-0.352,-2.928], [-0.477,-2.925],
        [-0.599,-2.915], [-0.718,-2.897], [-0.832,-2.873], [-0.943,-2.842], [-1.051,-2.805], [-1.155,-2.76], [-1.255,-2.708], [-1.351,-2.65],
        [-1.444,-2.585], [-1.533,-2.513], [-1.618,-2.434], [-1.698,-2.348], [-1.771,-2.257], [-1.837,-2.159], [-1.896,-2.056], [-1.949,-1.947],
        [-1.994,-1.832], [-2.032,-1.711], [-2.064,-1.584], [-2.088,-1.451], [-2.105,-1.312], [-2.116,-1.167], [4.08,2.321], [4.08,-4.221],
        [5.742,-4.221], [5.742,-0.501], [5.745,-0.387], [5.754,-0.278], [5.768,-0.174], [5.788,-0.075], [5.813,0.018], [5.844,0.107],
        [5.881,0.191], [5.924,0.27], [5.972,0.343], [6.026,0.412], [6.086,0.476], [6.151,0.534], [6.221,0.588], [6.294,0.637],
        [6.37,0.681], [6.449,0.721], [6.531,0.756], [6.616,0.786], [6.704,0.812], [6.796,0.833], [6.891,0.85], [6.988,0.861],
        [7.089,0.868], [7.193,0.871], [8.011,0.871], [8.011,2.348], [7.219,2.348], [7.146,2.347], [7.073,2.343], [7.002,2.336],
        [6.933,2.327], [6.865,2.316], [6.799,2.302], [6.734,2.285], [6.671,2.266], [6.61,2.244], [6.55,2.22], [6.492,2.193],
        [6.435,2.163], [6.38,2.131], [6.328,2.096], [6.278,2.058], [6.232,2.017], [6.188,1.973], [6.146,1.926], [6.107,1.876],
        [6.071,1.823], [6.038,1.767], [6.007,1.709], [5.979,1.647], [5.953,1.583], [5.716,1.583], [5.716,2.321], [9.831,2.321],
        [8.064,2.321], [10.148,-4.221], [12.786,-4.221], [14.87,2.321], [13.102,2.321], [11.585,-3.007], [11.348,-3.007], [15.239,4.142],
        [15.241,4.064], [15.248,3.989], [15.259,3.916], [15.274,3.846], [15.293,3.778], [15.317,3.713], [15.345,3.651], [15.377,3.591],
        [15.414,3.533], [15.454,3.479], [15.5,3.426], [15.549,3.377], [15.602,3.33], [15.656,3.288], [15.713,3.25], [15.771,3.216],
        [15.832,3.185], [15.894,3.159], [15.958,3.137], [16.024,3.119], [16.092,3.105], [16.162,3.095], [16.234,3.089], [16.308,3.087],
        [16.383,3.089], [16.457,3.095], [16.529,3.105], [16.598,3.119], [16.665,3.137], [16.73,3.159], [16.792,3.185], [16.853,3.216],
        [16.911,3.25], [16.967,3.288], [17.021,3.33], [17.073,3.377], [17.121,3.426], [17.165,3.479], [17.205,3.533], [17.241,3.591],
        [17.273,3.651], [17.3,3.713], [17.323,3.778], [17.342,3.846], [17.357,3.916], [17.368,3.989], [17.374,4.064], [17.376,4.142],
        [17.374,4.22], [17.368,4.295], [17.357,4.368], [17.342,4.438], [17.323,4.505], [17.3,4.57], [17.273,4.633], [17.241,4.693],
        [17.205,4.75], [17.165,4.805], [17.121,4.857], [17.073,4.907], [17.021,4.953], [16.967,4.995], [16.911,5.034], [16.853,5.068],
        [16.792,5.098], [16.73,5.124], [16.665,5.147], [16.598,5.165], [16.529,5.179], [16.457,5.189], [16.383,5.195], [16.308,5.197],
        [16.234,5.195], [16.162,5.189], [16.092,5.179], [16.024,5.165], [15.958,5.147], [15.894,5.124], [15.832,5.098], [15.771,5.068],
        [15.713,5.034], [15.656,4.995], [15.602,4.953], [15.549,4.907], [15.5,4.857], [15.454,4.805], [15.414,4.75], [15.377,4.693],
        [15.345,4.633], [15.317,4.57], [15.293,4.505], [15.274,4.438], [15.259,4.368], [15.248,4.295], [15.241,4.22], [15.477,2.321],
        [15.477,-4.221], [17.139,-4.221], [17.139,2.321], [18.141,-0.844], [18.141,-1.055], [18.144,-1.229], [18.154,-1.399], [18.169,-1.564],
        [18.191,-1.725], [18.219,-1.882], [18.253,-2.035], [18.294,-2.183], [18.34,-2.327], [18.393,-2.467], [18.452,-2.603], [18.518,-2.735],
        [18.59,-2.862], [18.667,-2.985], [18.748,-3.103], [18.834,-3.216], [18.925,-3.324], [19.02,-3.427], [19.12,-3.525], [19.225,-3.618],
        [19.334,-3.706], [19.448,-3.79], [19.566,-3.868], [19.689,-3.941], [19.816,-4.01], [19.947,-4.073], [20.081,-4.131], [20.218,-4.183],
        [20.357,-4.23], [20.499,-4.271], [20.644,-4.307], [20.791,-4.337], [20.942,-4.362], [21.095,-4.381], [21.251,-4.395], [21.409,-4.403],
        [21.571,-4.406], [21.732,-4.403], [21.89,-4.395], [22.046,-4.381], [22.199,-4.362], [22.35,-4.337], [22.497,-4.307], [22.642,-4.271],
        [22.784,-4.23], [22.923,-4.183], [23.06,-4.131], [23.194,-4.073], [23.325,-4.01], [23.452,-3.941], [23.575,-3.868], [23.693,-3.79],
        [23.807,-3.706], [23.916,-3.618], [24.021,-3.525], [24.121,-3.427], [24.216,-3.324], [24.307,-3.216], [24.393,-3.103], [24.474,-2.985],
        [24.552,-2.862], [24.623,-2.735], [24.689,-2.603], [24.748,-2.467], [24.801,-2.327], [24.847,-2.183], [24.888,-2.035], [24.922,-1.882],
        [24.95,-1.725], [24.972,-1.564], [24.988,-1.399], [24.997,-1.229], [25,-1.055], [25,-0.844], [24.997,-0.67], [24.988,-0.501],
        [24.972,-0.336], [24.95,-0.174], [24.922,-0.017], [24.888,0.135], [24.847,0.284], [24.801,0.428], [24.748,0.568], [24.689,0.704],
        [24.623,0.835], [24.552,0.963], [24.474,1.086], [24.393,1.204], [24.307,1.317], [24.216,1.425], [24.121,1.528], [24.021,1.626],
        [23.916,1.719], [23.807,1.807], [23.693,1.89], [23.575,1.969], [23.452,2.042], [23.325,2.11], [23.194,2.174], [23.06,2.231],
        [22.923,2.284], [22.784,2.33], [22.642,2.372], [22.497,2.407], [22.35,2.437], [22.199,2.462], [22.046,2.481], [21.89,2.495],
        [21.732,2.503], [21.571,2.506], [21.409,2.503], [21.251,2.495], [21.095,2.481], [20.942,2.462], [20.791,2.437], [20.644,2.407],
        [20.499,2.372], [20.357,2.33], [20.218,2.284], [20.081,2.231], [19.947,2.174], [19.816,2.11], [19.689,2.042], [19.566,1.969],
        [19.448,1.89], [19.334,1.807], [19.225,1.719], [19.12,1.626], [19.02,1.528], [18.925,1.425], [18.834,1.317], [18.748,1.204],
        [18.667,1.086], [18.59,0.963], [18.518,0.835], [18.452,0.704], [18.393,0.568], [18.34,0.428], [18.294,0.284], [18.253,0.135],
        [18.219,-0.017], [18.191,-0.174], [18.169,-0.336], [18.154,-0.501], [18.144,-0.67], [19.803,-1.016], [19.803,-0.884], [19.807,-0.733],
        [19.817,-0.588], [19.834,-0.449], [19.859,-0.316], [19.89,-0.189], [19.928,-0.068], [19.974,0.048], [20.026,0.157], [20.085,0.26],
        [20.151,0.357], [20.224,0.449], [20.304,0.534], [20.39,0.613], [20.479,0.685], [20.571,0.751], [20.668,0.809], [20.768,0.861],
        [20.871,0.905], [20.979,0.943], [21.09,0.974], [21.204,0.998], [21.323,1.015], [21.445,1.025], [21.571,1.029], [21.698,1.025],
        [21.822,1.015], [21.942,0.998], [22.058,0.974], [22.17,0.943], [22.278,0.905], [22.382,0.861], [22.482,0.809], [22.578,0.751],
        [22.671,0.685], [22.759,0.613], [22.843,0.534], [22.922,0.449], [22.995,0.357], [23.06,0.26], [23.118,0.157], [23.17,0.048],
        [23.214,-0.068], [23.252,-0.189], [23.283,-0.316], [23.307,-0.449], [23.324,-0.588], [23.335,-0.733], [23.338,-0.884], [23.338,-1.016],
        [23.335,-1.167], [23.324,-1.312], [23.307,-1.451], [23.282,-1.584], [23.251,-1.711], [23.213,-1.832], [23.167,-1.947], [23.115,-2.056],
        [23.056,-2.159], [22.99,-2.257], [22.917,-2.348], [22.837,-2.434], [22.751,-2.513], [22.662,-2.585], [22.57,-2.65], [22.473,-2.708],
        [22.373,-2.76], [22.27,-2.805], [22.162,-2.842], [22.051,-2.873], [21.937,-2.897], [21.818,-2.915], [21.696,-2.925], [21.571,-2.928],
        [21.445,-2.925], [21.323,-2.915], [21.204,-2.897], [21.09,-2.873], [20.979,-2.842], [20.871,-2.805], [20.768,-2.76], [20.668,-2.708],
        [20.571,-2.65], [20.479,-2.585], [20.39,-2.513], [20.304,-2.434], [20.224,-2.348], [20.151,-2.257], [20.085,-2.159], [20.026,-2.056],
        [19.974,-1.947], [19.928,-1.832], [19.89,-1.711], [19.859,-1.584], [19.834,-1.451], [19.817,-1.312], [19.807,-1.167]
    ], paths = [
        [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99],
        [100,101,102,103,104,105,106,107,108,109,110,111],
        [112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161],
        [162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307],
        [308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405],
        [406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462],
        [463,464,465,466,467,468,469,470],
        [471,472,473,474,475,476,477,478,479,480,481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566],
        [567,568,569,570],
        [571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600,601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716],
        [717,718,719,720,721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810,811,812,813,814]
    ]);
}
