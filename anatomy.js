'use strict';
// Geometry: muscle polygons include react-body-highlighter data (MIT) plus regions
// authored for Live Fit FC; bones/joints are authored polygons over the LadyofHats
// public-domain skeleton charts. Full notices and sources in README.md.
const ANATOMY = {"muscles":{"front":[{"id":"m-front-chest-0","slug":"chest","name":"Left · Pectoralis major · chest","function":"Brings the upper arm forward and across the body.","note":"In a push-up or elevated push, watch for a controlled lower and an even press.","points":"518 416 510 551 580 580 678 555 706 473 620 416"},{"id":"m-front-chest-1","slug":"chest","name":"Right · Pectoralis major · chest","function":"Brings the upper arm forward and across the body.","note":"In a push-up or elevated push, watch for a controlled lower and an even press.","points":"298 465 314 555 408 580 482 551 478 420 376 420"},{"id":"m-front-obliques-0","slug":"obliques","name":"Left · Obliques","function":"Turn the trunk and help resist unwanted twisting.","note":"In a carry or grip hold, watch whether the ribs and pelvis stay facing forward.","points":"686 633 673 571 588 596 600 641 604 833 657 788 665 698"},{"id":"m-front-obliques-1","slug":"obliques","name":"Right · Obliques","function":"Turn the trunk and help resist unwanted twisting.","note":"In a carry or grip hold, watch whether the ribs and pelvis stay facing forward.","points":"339 784 331 718 310 633 322 571 408 592 392 633 392 837"},{"id":"m-front-abs-0","slug":"abs","name":"Left · Rectus abdominis · abs","function":"Bends the trunk and helps control the rib-to-pelvis position.","note":"In an overhead squat or push-up, watch whether the trunk position changes as the effort rises.","points":"563 592 580 641 584 780 584 927 563 984 551 1041 514 1078 510 845 506 673 510 571"},{"id":"m-front-abs-1","slug":"abs","name":"Right · Rectus abdominis · abs","function":"Bends the trunk and helps control the rib-to-pelvis position.","note":"In an overhead squat or push-up, watch whether the trunk position changes as the effort rises.","points":"437 588 486 571 490 673 486 845 482 1073 445 1037 408 914 408 784 412 645"},{"id":"m-front-biceps-0","slug":"biceps","name":"Right · Biceps brachii","function":"Bends the elbow and turns the palm upward.","note":"In a carry or grip hold, watch elbow position and whether it stays consistent.","points":"167 682 180 714 229 661 290 539 278 494 204 559"},{"id":"m-front-biceps-1","slug":"biceps","name":"Left · Biceps brachii","function":"Bends the elbow and turns the palm upward.","note":"In a carry or grip hold, watch elbow position and whether it stays consistent.","points":"714 494 702 547 763 661 816 718 829 690 788 555"},{"id":"m-front-triceps-0","slug":"triceps","name":"Left · Triceps brachii","function":"Straightens the elbow.","note":"In a push-up or elevated push, watch for even elbow movement and a controlled finish.","points":"694 555 694 616 759 727 776 702 755 673"},{"id":"m-front-triceps-1","slug":"triceps","name":"Right · Triceps brachii","function":"Straightens the elbow.","note":"In a push-up or elevated push, watch for even elbow movement and a controlled finish.","points":"224 694 298 555 298 608 229 731"},{"id":"m-front-neck-0","slug":"sternocleidomastoid","name":"Left · Sternocleidomastoid","function":"Turns the head and helps bend the neck to the side.","note":"In a hip hinge or carry, watch whether the head stays in line with the trunk instead of jutting forward.","points":"555 237 506 335 506 392 616 400 706 449 694 367 633 351 584 306"},{"id":"m-front-neck-1","slug":"sternocleidomastoid","name":"Right · Sternocleidomastoid","function":"Turns the head and helps bend the neck to the side.","note":"In a hip hinge or carry, watch whether the head stays in line with the trunk instead of jutting forward.","points":"290 449 302 371 363 351 412 302 445 245 490 339 486 392 380 396"},{"id":"m-front-front-deltoids-0","slug":"anterior-deltoid","name":"Left · Anterior deltoid","function":"Lifts the arm forward and helps with pressing.","note":"In an overhead squat, watch how the arms rise and whether the ribs lift with them.","points":"784 531 796 478 792 412 759 380 710 363 722 429 714 473"},{"id":"m-front-front-deltoids-1","slug":"anterior-deltoid","name":"Right · Anterior deltoid","function":"Lifts the arm forward and helps with pressing.","note":"In an overhead squat, watch how the arms rise and whether the ribs lift with them.","points":"282 473 212 531 200 478 204 408 245 371 286 371 269 433"},{"id":"m-front-abductors-0","slug":"adductors","name":"Left · Inner thigh · adductors","function":"Draws the thigh toward the midline and helps control the hip.","note":"In split stance or a reverse lunge, watch knee direction and side-to-side control.","points":"527 1102 543 1249 600 1102 620 1000 649 943 600 927 567 1045"},{"id":"m-front-abductors-1","slug":"adductors","name":"Right · Inner thigh · adductors","function":"Draws the thigh toward the midline and helps control the hip.","note":"In split stance or a reverse lunge, watch knee direction and side-to-side control.","points":"478 1106 449 1253 420 1159 404 1131 396 1073 380 1024 347 939 396 922 416 992 437 1053"},{"id":"m-front-quadriceps-0","slug":"rectus-femoris","name":"Right · Rectus femoris","function":"Straightens the knee and helps lift the thigh.","note":"In an overhead squat, watch knee tracking and whether the thigh works evenly on both sides.","points":"347 988 371 1082 371 1278 343 1371 310 1327 294 1200 282 1114 294 1008 322 947"},{"id":"m-front-quadriceps-1","slug":"rectus-femoris","name":"Left · Rectus femoris","function":"Straightens the knee and helps lift the thigh.","note":"In an overhead squat, watch knee tracking and whether the thigh works evenly on both sides.","points":"633 1057 645 1000 669 947 702 1012 710 1118 682 1331 653 1376 624 1286 620 1114"},{"id":"m-front-quadriceps-2","slug":"vastus-medialis","name":"Right · Vastus medialis","function":"Straightens the knee, especially the last part of the movement.","note":"In a squat or split stance, watch the kneecap tracking over the foot near the top of the movement.","points":"388 1294 384 1122 412 1184 445 1294 429 1351 400 1461 363 1465 355 1400"},{"id":"m-front-quadriceps-3","slug":"vastus-medialis","name":"Left · Vastus medialis","function":"Straightens the knee, especially the last part of the movement.","note":"In a squat or split stance, watch the kneecap tracking over the foot near the top of the movement.","points":"596 1457 555 1290 608 1139 612 1302 641 1396 629 1465"},{"id":"m-front-quadriceps-4","slug":"vastus-lateralis","name":"Right · Vastus lateralis","function":"Straightens the knee from the outer side of the thigh.","note":"In a squat, watch for even thigh effort and knees tracking in line with the feet.","points":"327 1384 265 1457 257 1367 257 1273 269 1143 294 1335"},{"id":"m-front-quadriceps-5","slug":"vastus-lateralis","name":"Left · Vastus lateralis","function":"Straightens the knee from the outer side of the thigh.","note":"In a squat, watch for even thigh effort and knees tracking in line with the feet.","points":"718 1131 739 1241 739 1404 727 1457 665 1384 702 1335"},{"id":"m-front-calves-0","slug":"fibularis-longus","name":"Left · Fibularis longus · peroneals","function":"Turn the foot outward and help steady the ankle from the outer side.","note":"In split stance, watch whether the ankle rolls outward or the foot loses its steady base.","points":"714 1604 735 1535 767 1612 796 1678 784 1878 796 1955 747 1955"},{"id":"m-front-calves-1","slug":"fibularis-longus","name":"Right · Fibularis longus · peroneals","function":"Turn the foot outward and help steady the ankle from the outer side.","note":"In split stance, watch whether the ankle rolls outward or the foot loses its steady base.","points":"249 1947 278 1649 282 1604 261 1543 249 1576 224 1616 208 1678 220 1882 208 1955"},{"id":"m-front-calves-2","slug":"tibialis-anterior","name":"Left · Tibialis anterior","function":"Lifts the front of the foot and helps control it on the way down.","note":"In knee-to-wall, watch the shin angle; when walking, note any foot slap or toe catching.","points":"727 1951 698 1592 653 1584 641 1624 641 1653 657 1771"},{"id":"m-front-calves-3","slug":"tibialis-anterior","name":"Right · Tibialis anterior","function":"Lifts the front of the foot and helps control it on the way down.","note":"In knee-to-wall, watch the shin angle; when walking, note any foot slap or toe catching.","points":"355 1584 359 1624 359 1669 351 1722 351 1767 322 1820 306 1873 269 1947 273 1878 282 1804 286 1755 290 1698 298 1641 302 1588"},{"id":"m-front-forearm-0","slug":"forearm-flexors","name":"Right · Forearm flexors","function":"Curl the wrist and close the fingers for gripping.","note":"In a carry or grip hold, watch grip endurance and whether the wrist stays in a strong, near-neutral position.","points":"61 886 102 751 147 702 163 743 192 735 45 976 0 1000"},{"id":"m-front-forearm-1","slug":"forearm-flexors","name":"Left · Forearm flexors","function":"Curl the wrist and close the fingers for gripping.","note":"In a carry or grip hold, watch grip endurance and whether the wrist stays in a strong, near-neutral position.","points":"845 698 833 735 800 731 951 984 1000 1004 935 894 898 763"},{"id":"m-front-forearm-2","slug":"forearm-flexors","name":"Left · Forearm flexors","function":"Curl the wrist and close the fingers for gripping.","note":"In a carry or grip hold, watch grip endurance and whether the wrist stays in a strong, near-neutral position.","points":"776 722 776 776 804 841 853 898 922 1012 947 996"},{"id":"m-front-forearm-3","slug":"forearm-flexors","name":"Right · Forearm flexors","function":"Curl the wrist and close the fingers for gripping.","note":"In a carry or grip hold, watch grip endurance and whether the wrist stays in a strong, near-neutral position.","points":"69 1012 135 906 188 841 216 771 212 718 49 988"},{"id":"m-front-hip-abductors-right","slug":"gluteus-medius","name":"Right · Gluteus medius · hip abductors","function":"Moves the thigh outward and helps keep the pelvis level.","note":"In split stance or a reverse lunge, watch pelvic level and side-to-side sway.","points":"310 805 342 835 374 890 340 930 300 965 280 990 284 895"},{"id":"m-front-hip-abductors-left","slug":"gluteus-medius","name":"Left · Gluteus medius · hip abductors","function":"Moves the thigh outward and helps keep the pelvis level.","note":"In split stance or a reverse lunge, watch pelvic level and side-to-side sway.","points":"690 805 658 835 626 890 660 930 700 965 720 990 716 895"},{"id":"m-front-pectoralis-minor-0","slug":"pectoralis-minor","name":"Right · Pectoralis minor","function":"Pulls the shoulder blade forward and down; sits under the chest muscle.","note":"In a push-up, watch for the shoulder rolling forward at the top of the press.","points":"330 520 420 545 430 590 350 585 315 555"},{"id":"m-front-pectoralis-minor-1","slug":"pectoralis-minor","name":"Left · Pectoralis minor","function":"Pulls the shoulder blade forward and down; sits under the chest muscle.","note":"In a push-up, watch for the shoulder rolling forward at the top of the press.","points":"666 520 576 545 566 590 646 585 681 555"},{"id":"m-front-serratus-anterior-0","slug":"serratus-anterior","name":"Right · Serratus anterior","function":"Holds the shoulder blade against the ribs and helps it rotate as the arm rises.","note":"In a push-up, watch the shoulder blades: they should glide, not lift off the ribs at the edges.","points":"295 585 340 600 335 760 295 770 278 680"},{"id":"m-front-serratus-anterior-1","slug":"serratus-anterior","name":"Left · Serratus anterior","function":"Holds the shoulder blade against the ribs and helps it rotate as the arm rises.","note":"In a push-up, watch the shoulder blades: they should glide, not lift off the ribs at the edges.","points":"701 585 656 600 661 760 701 770 718 680"},{"id":"m-front-subscapularis-0","slug":"subscapularis","name":"Right · Subscapularis · rotator cuff","function":"Rotates the arm inward; sits on the front of the shoulder blade, shown here at the armpit.","note":"In an overhead squat, watch for arms drifting forward or elbows bending to finish the reach.","points":"300 470 350 460 360 540 310 550"},{"id":"m-front-subscapularis-1","slug":"subscapularis","name":"Left · Subscapularis · rotator cuff","function":"Rotates the arm inward; sits on the front of the shoulder blade, shown here at the armpit.","note":"In an overhead squat, watch for arms drifting forward or elbows bending to finish the reach.","points":"696 470 646 460 636 540 686 550"},{"id":"m-front-scalenes-0","slug":"scalenes","name":"Left · Scalenes · side of neck","function":"Side-bend the neck and help lift the upper ribs in breathing.","note":"In any check, watch for neck tension or breath held high in the chest under effort.","points":"600 300 640 310 635 370 600 365"},{"id":"m-front-scalenes-1","slug":"scalenes","name":"Right · Scalenes · side of neck","function":"Side-bend the neck and help lift the upper ribs in breathing.","note":"In any check, watch for neck tension or breath held high in the chest under effort.","points":"396 300 356 310 361 370 396 365"},{"id":"m-front-masseter-0","slug":"masseter","name":"Right · Masseter · jaw","function":"Closes the jaw for chewing and clenching.","note":"During hard efforts, watch for jaw clenching as a sign of whole-body tension.","points":"430 185 470 180 472 225 435 230"},{"id":"m-front-masseter-1","slug":"masseter","name":"Left · Masseter · jaw","function":"Closes the jaw for chewing and clenching.","note":"During hard efforts, watch for jaw clenching as a sign of whole-body tension.","points":"566 185 526 180 524 225 561 230"},{"id":"m-front-temporalis-0","slug":"temporalis","name":"Right · Temporalis · temple","function":"Closes the jaw and pulls it back.","note":"During hard efforts, watch for jaw clenching or temple tension as effort rises.","points":"425 80 465 70 470 120 430 125"},{"id":"m-front-temporalis-1","slug":"temporalis","name":"Left · Temporalis · temple","function":"Closes the jaw and pulls it back.","note":"During hard efforts, watch for jaw clenching or temple tension as effort rises.","points":"571 80 531 70 526 120 566 125"},{"id":"m-front-deep-neck-flexors-0","slug":"deep-neck-flexors","name":"Deep neck flexors","function":"Steady the head and help hold a gentle chin tuck.","note":"In a hinge or push-up, watch whether the head pokes forward of the trunk.","points":"470 300 526 300 522 360 474 360"},{"id":"m-front-diaphragm-0","slug":"diaphragm","name":"Diaphragm","function":"The main breathing muscle; its pressure helps brace the trunk.","note":"During loaded checks, watch whether the client breathes and braces or holds one long breath.","points":"400 560 596 560 580 610 416 610"},{"id":"m-front-transverse-abdominis-0","slug":"transverse-abdominis","name":"Transverse abdominis · deep core","function":"Wraps the waist like a corset and helps manage trunk pressure.","note":"In a carry, watch whether the waist stays controlled or the belly pushes out as load rises.","points":"400 985 596 985 590 1075 406 1075"},{"id":"m-front-intercostals-0","slug":"intercostals","name":"Right · Intercostals · between the ribs","function":"Lift and lower the ribs for breathing and help brace the trunk.","note":"During any check, watch breathing pattern: chest, belly, or both, and whether the client holds their breath.","points":"310 470 390 480 385 560 315 555"},{"id":"m-front-intercostals-1","slug":"intercostals","name":"Left · Intercostals · between the ribs","function":"Lift and lower the ribs for breathing and help brace the trunk.","note":"During any check, watch breathing pattern: chest, belly, or both, and whether the client holds their breath.","points":"686 470 606 480 611 560 681 555"},{"id":"m-front-pelvic-floor-0","slug":"pelvic-floor","name":"Pelvic floor","function":"Forms the base of the trunk and works with breathing and bracing.","note":"You cannot see this group directly; note breath holding and bracing strategy during loaded checks.","points":"455 1090 541 1090 530 1150 466 1150"},{"id":"m-front-iliopsoas-0","slug":"iliopsoas","name":"Right · Iliopsoas · hip flexors","function":"The main hip flexor group; lifts the thigh and steadies the low back.","note":"In split stance, watch whether the back leg can extend without the low back arching hard.","points":"430 1010 490 1000 470 1180 420 1240 395 1150"},{"id":"m-front-iliopsoas-1","slug":"iliopsoas","name":"Left · Iliopsoas · hip flexors","function":"The main hip flexor group; lifts the thigh and steadies the low back.","note":"In split stance, watch whether the back leg can extend without the low back arching hard.","points":"566 1010 506 1000 526 1180 576 1240 601 1150"},{"id":"m-front-sartorius-0","slug":"sartorius","name":"Right · Sartorius","function":"Crosses the thigh diagonally; helps flex the hip and knee together.","note":"In split stance, watch knee and foot direction staying matched.","points":"350 1080 410 1060 430 1330 395 1420 360 1340 330 1150"},{"id":"m-front-sartorius-1","slug":"sartorius","name":"Left · Sartorius","function":"Crosses the thigh diagonally; helps flex the hip and knee together.","note":"In split stance, watch knee and foot direction staying matched.","points":"646 1080 586 1060 566 1330 601 1420 636 1340 666 1150"},{"id":"m-front-tensor-fasciae-latae-0","slug":"tensor-fasciae-latae","name":"Right · Tensor fasciae latae · TFL","function":"Helps flex and steady the hip; tensions the band down the outer thigh.","note":"In split stance, watch whether the knee dives inward or the pelvis shifts sideways.","points":"300 1010 360 1000 370 1120 315 1130"},{"id":"m-front-tensor-fasciae-latae-1","slug":"tensor-fasciae-latae","name":"Left · Tensor fasciae latae · TFL","function":"Helps flex and steady the hip; tensions the band down the outer thigh.","note":"In split stance, watch whether the knee dives inward or the pelvis shifts sideways.","points":"696 1010 636 1000 626 1120 681 1130"},{"id":"m-front-gracilis-0","slug":"gracilis","name":"Right · Gracilis","function":"A long strap down the inner thigh that helps bring the leg in and bend the knee.","note":"In a squat, watch knees tracking in line with feet rather than collapsing inward.","points":"455 1150 490 1140 488 1420 460 1430"},{"id":"m-front-gracilis-1","slug":"gracilis","name":"Left · Gracilis","function":"A long strap down the inner thigh that helps bring the leg in and bend the knee.","note":"In a squat, watch knees tracking in line with feet rather than collapsing inward.","points":"541 1150 506 1140 508 1420 536 1430"},{"id":"m-front-vastus-intermedius-0","slug":"vastus-intermedius","name":"Right · Vastus intermedius","function":"Straightens the knee from deep in the front thigh, under the rectus femoris.","note":"In a squat, watch for even front-thigh effort and smooth knee extension.","points":"420 1160 490 1150 488 1380 425 1390"},{"id":"m-front-vastus-intermedius-1","slug":"vastus-intermedius","name":"Left · Vastus intermedius","function":"Straightens the knee from deep in the front thigh, under the rectus femoris.","note":"In a squat, watch for even front-thigh effort and smooth knee extension.","points":"576 1160 506 1150 508 1380 571 1390"},{"id":"m-front-brachialis-0","slug":"brachialis","name":"Right · Brachialis","function":"Bends the elbow from under the biceps, whatever the palm position.","note":"In a carry, watch elbow position staying consistent as grip tires.","points":"215 600 275 590 285 690 225 700"},{"id":"m-front-brachialis-1","slug":"brachialis","name":"Left · Brachialis","function":"Bends the elbow from under the biceps, whatever the palm position.","note":"In a carry, watch elbow position staying consistent as grip tires.","points":"781 600 721 590 711 690 771 700"},{"id":"m-front-brachioradialis-0","slug":"brachioradialis","name":"Right · Brachioradialis","function":"Bends the elbow, strongest with the thumb pointing up.","note":"In a carry with a neutral grip, watch for even elbow angles on both sides.","points":"120 720 185 710 200 830 140 850"},{"id":"m-front-brachioradialis-1","slug":"brachioradialis","name":"Left · Brachioradialis","function":"Bends the elbow, strongest with the thumb pointing up.","note":"In a carry with a neutral grip, watch for even elbow angles on both sides.","points":"876 720 811 710 796 830 856 850"},{"id":"m-front-lateral-deltoid-0","slug":"lateral-deltoid","name":"Left · Lateral deltoid","function":"Lifts the arm out to the side.","note":"In an overhead squat, watch whether the arms reach overhead without the trunk leaning.","points":"770 420 815 430 810 540 765 530"},{"id":"m-front-lateral-deltoid-1","slug":"lateral-deltoid","name":"Right · Lateral deltoid","function":"Lifts the arm out to the side.","note":"In an overhead squat, watch whether the arms reach overhead without the trunk leaning.","points":"226 420 181 430 186 540 231 530"},{"id":"m-front-hand-intrinsics-0","slug":"hand-intrinsics","name":"Right · Hand intrinsics","function":"Small muscles inside the hand that shape grip and finger control.","note":"In a carry or grip hold, watch whether grip fades evenly or one hand gives out early.","points":"95 1030 175 1020 185 1160 110 1180"},{"id":"m-front-hand-intrinsics-1","slug":"hand-intrinsics","name":"Left · Hand intrinsics","function":"Small muscles inside the hand that shape grip and finger control.","note":"In a carry or grip hold, watch whether grip fades evenly or one hand gives out early.","points":"901 1030 821 1020 811 1160 886 1180"},{"id":"m-front-foot-intrinsics-0","slug":"foot-intrinsics","name":"Right · Foot intrinsics · sole of foot","function":"Small muscles that shape the arch and steady the toes.","note":"In split stance, watch whether the toes grip the floor or the arch collapses.","points":"255 1960 360 1955 365 2080 260 2090"},{"id":"m-front-foot-intrinsics-1","slug":"foot-intrinsics","name":"Left · Foot intrinsics · sole of foot","function":"Small muscles that shape the arch and steady the toes.","note":"In split stance, watch whether the toes grip the floor or the arch collapses.","points":"741 1960 636 1955 631 2080 736 2090"}],"back":[{"id":"m-back-back-deltoids-0","slug":"posterior-deltoid","name":"Left · Posterior deltoid","function":"Moves the upper arm backward and out to the side.","note":"In a carry or grip hold, watch how the upper arms sit beside the trunk.","points":"294 370 230 391 174 443 183 536 243 494 272 464"},{"id":"m-back-back-deltoids-1","slug":"posterior-deltoid","name":"Right · Posterior deltoid","function":"Moves the upper arm backward and out to the side.","note":"In a carry or grip hold, watch how the upper arms sit beside the trunk.","points":"711 370 783 396 826 447 817 536 749 489 723 451"},{"id":"m-back-upper-back-0","slug":"latissimus-dorsi","name":"Left · Latissimus dorsi","function":"Helps draw the arm toward the trunk and control its position.","note":"In an overhead squat, watch the overhead reach alongside rib and trunk position.","points":"311 387 281 489 285 553 340 753 472 711 472 664 366 540 336 413"},{"id":"m-back-upper-back-1","slug":"latissimus-dorsi","name":"Right · Latissimus dorsi","function":"Helps draw the arm toward the trunk and control its position.","note":"In an overhead squat, watch the overhead reach alongside rib and trunk position.","points":"689 387 719 494 715 562 660 753 528 711 528 664 634 545 664 417"},{"id":"m-back-triceps-0","slug":"triceps","name":"Left · Triceps brachii","function":"Straightens the elbow.","note":"In a push-up or elevated push, watch for even elbow movement and a controlled finish.","points":"268 498 179 557 145 723 166 817 217 638 268 557"},{"id":"m-back-triceps-1","slug":"triceps","name":"Right · Triceps brachii","function":"Straightens the elbow.","note":"In a push-up or elevated push, watch for even elbow movement and a controlled finish.","points":"736 502 821 557 860 732 834 821 779 630 732 557"},{"id":"m-back-triceps-2","slug":"triceps","name":"Left · Triceps brachii","function":"Straightens the elbow.","note":"In a push-up or elevated push, watch for even elbow movement and a controlled finish.","points":"268 583 268 685 230 753 191 774 226 655"},{"id":"m-back-triceps-3","slug":"triceps","name":"Right · Triceps brachii","function":"Straightens the elbow.","note":"In a push-up or elevated push, watch for even elbow movement and a controlled finish.","points":"728 583 770 647 804 774 766 753 728 689"},{"id":"m-back-lower-back-0","slug":"erector-spinae","name":"Left · Erector spinae · spinal extensors","function":"Helps hold the trunk upright and control forward bending.","note":"In a hip hinge, watch the trunk shape while the hips move back.","points":"477 728 345 770 353 834 494 1021 468 830"},{"id":"m-back-lower-back-1","slug":"erector-spinae","name":"Right · Erector spinae · spinal extensors","function":"Helps hold the trunk upright and control forward bending.","note":"In a hip hinge, watch the trunk shape while the hips move back.","points":"523 728 655 770 647 834 506 1021 532 838"},{"id":"m-back-forearm-0","slug":"forearm-extensors","name":"Right · Forearm extensors","function":"Open the hand and lift the back of the wrist.","note":"In a carry, watch whether the wrist drops into a curled position as grip tires.","points":"864 757 911 834 932 940 1000 1064 962 1043 881 894 843 838"},{"id":"m-back-forearm-1","slug":"forearm-extensors","name":"Left · Forearm extensors","function":"Open the hand and lift the back of the wrist.","note":"In a carry, watch whether the wrist drops into a curled position as grip tires.","points":"136 757 89 838 68 936 0 1064 38 1043 123 885 157 830"},{"id":"m-back-forearm-2","slug":"forearm-extensors","name":"Right · Forearm extensors","function":"Open the hand and lift the back of the wrist.","note":"In a carry, watch whether the wrist drops into a curled position as grip tires.","points":"813 796 774 779 791 847 911 1038 932 1089 945 1047"},{"id":"m-back-forearm-3","slug":"forearm-extensors","name":"Left · Forearm extensors","function":"Open the hand and lift the back of the wrist.","note":"In a carry, watch whether the wrist drops into a curled position as grip tires.","points":"187 796 221 779 209 843 94 1030 68 1085 51 1047"},{"id":"m-back-gluteal-0","slug":"gluteus-maximus","name":"Left · Gluteus maximus","function":"Extends the hip to help stand up and move forward.","note":"In a hip hinge or reverse lunge, watch for controlled hip movement and an even return to standing.","points":"447 996 302 1085 298 1187 315 1260 472 1213 494 1149"},{"id":"m-back-gluteal-1","slug":"gluteus-maximus","name":"Right · Gluteus maximus","function":"Extends the hip to help stand up and move forward.","note":"In a hip hinge or reverse lunge, watch for controlled hip movement and an even return to standing.","points":"553 991 511 1145 523 1209 681 1260 698 1191 694 1085"},{"id":"m-back-adductor-0","slug":"adductors","name":"Left · Adductors · inner thigh","function":"Draws the thigh toward the midline and helps control the hip.","note":"In split stance or a reverse lunge, watch how the thigh tracks as weight shifts.","points":"481 1230 447 1230 413 1255 451 1443 485 1357 489 1294"},{"id":"m-back-adductor-1","slug":"adductors","name":"Right · Adductors · inner thigh","function":"Draws the thigh toward the midline and helps control the hip.","note":"In split stance or a reverse lunge, watch how the thigh tracks as weight shifts.","points":"519 1226 557 1234 591 1260 549 1443 519 1362 511 1294"},{"id":"m-back-hamstring-0","slug":"biceps-femoris","name":"Left · Biceps femoris","function":"Bends the knee and helps extend the hip from the outer back thigh.","note":"In a hip hinge, watch for even work across the back of the thigh and a controlled lower.","points":"289 1221 311 1294 366 1260 353 1353 345 1502 294 1583 289 1468 277 1413 272 1315"},{"id":"m-back-hamstring-1","slug":"biceps-femoris","name":"Right · Biceps femoris","function":"Bends the knee and helps extend the hip from the outer back thigh.","note":"In a hip hinge, watch for even work across the back of the thigh and a controlled lower.","points":"715 1217 694 1289 638 1260 655 1366 664 1502 711 1583 715 1477 728 1421 736 1319"},{"id":"m-back-hamstring-2","slug":"semitendinosus","name":"Left · Semitendinosus","function":"Bends the knee and helps extend the hip from the inner back thigh.","note":"In a hip hinge, note any report of pulling high on the inner back thigh.","points":"387 1255 443 1460 404 1668 362 1528 370 1353"},{"id":"m-back-hamstring-3","slug":"semitendinosus","name":"Right · Semitendinosus","function":"Bends the knee and helps extend the hip from the inner back thigh.","note":"In a hip hinge, note any report of pulling high on the inner back thigh.","points":"617 1255 634 1362 643 1532 600 1668 562 1464"},{"id":"m-back-calves-0","slug":"gastrocnemius","name":"Left · Gastrocnemius","function":"Points the foot and helps bend the knee; the main calf muscle for push-off.","note":"In knee-to-wall and split stance, watch heel lift timing and whether both calves work evenly.","points":"294 1604 285 1672 247 1796 238 1928 255 1970 285 1932 298 1800 319 1711 319 1668"},{"id":"m-back-calves-1","slug":"gastrocnemius","name":"Left · Gastrocnemius","function":"Points the foot and helps bend the knee; the main calf muscle for push-off.","note":"In knee-to-wall and split stance, watch heel lift timing and whether both calves work evenly.","points":"374 1651 353 1677 332 1719 311 1804 302 1919 340 2000 387 1906 391 1689"},{"id":"m-back-calves-2","slug":"gastrocnemius","name":"Right · Gastrocnemius","function":"Points the foot and helps bend the knee; the main calf muscle for push-off.","note":"In knee-to-wall and split stance, watch heel lift timing and whether both calves work evenly.","points":"630 1651 613 1685 617 1906 664 1996 706 1919 689 1796 668 1702"},{"id":"m-back-calves-3","slug":"gastrocnemius","name":"Right · Gastrocnemius","function":"Points the foot and helps bend the knee; the main calf muscle for push-off.","note":"In knee-to-wall and split stance, watch heel lift timing and whether both calves work evenly.","points":"706 1604 723 1685 757 1791 766 1928 745 1966 723 1936 706 1796 681 1681"},{"id":"m-back-left-soleus-0","slug":"soleus","name":"Left · Soleus","function":"Helps lift the heel and control the shin over the foot.","note":"In ankle knee-to-wall with the knee bent, watch heel contact and a smooth forward reach.","points":"285 1957 302 1957 336 2017 306 2200 285 2136 268 1983"},{"id":"m-back-right-soleus-0","slug":"soleus","name":"Right · Soleus","function":"Helps lift the heel and control the shin over the foot.","note":"In ankle knee-to-wall with the knee bent, watch heel contact and a smooth forward reach.","points":"698 1957 719 1957 736 1983 719 2132 702 2196 672 2021"},{"id":"m-back-upper-trapezius-0","slug":"upper-trapezius","name":"Left · Upper trapezius","function":"Lifts the shoulder blade and helps hold the head up.","note":"In an overhead squat, watch for shoulders creeping up toward the ears as the arms rise.","points":"498 225 390 250 320 330 330 400 420 370 498 330"},{"id":"m-back-upper-trapezius-1","slug":"upper-trapezius","name":"Right · Upper trapezius","function":"Lifts the shoulder blade and helps hold the head up.","note":"In an overhead squat, watch for shoulders creeping up toward the ears as the arms rise.","points":"498 225 606 250 676 330 666 400 576 370 498 330"},{"id":"m-back-middle-trapezius-0","slug":"middle-trapezius","name":"Left · Middle trapezius","function":"Pulls the shoulder blades together toward the spine.","note":"In a hinge or carry, watch whether the shoulder blades stay set or drift wide apart.","points":"330 400 420 370 498 330 498 470 350 480"},{"id":"m-back-middle-trapezius-1","slug":"middle-trapezius","name":"Right · Middle trapezius","function":"Pulls the shoulder blades together toward the spine.","note":"In a hinge or carry, watch whether the shoulder blades stay set or drift wide apart.","points":"666 400 576 370 498 330 498 470 646 480"},{"id":"m-back-lower-trapezius-0","slug":"lower-trapezius","name":"Left · Lower trapezius","function":"Pulls the shoulder blades down and helps them rotate as the arm rises.","note":"In an overhead squat, watch whether the shoulder blades glide or the shoulders shrug instead.","points":"498 470 350 480 498 640"},{"id":"m-back-lower-trapezius-1","slug":"lower-trapezius","name":"Right · Lower trapezius","function":"Pulls the shoulder blades down and helps them rotate as the arm rises.","note":"In an overhead squat, watch whether the shoulder blades glide or the shoulders shrug instead.","points":"498 470 646 480 498 640"},{"id":"m-back-supraspinatus-0","slug":"supraspinatus","name":"Left · Supraspinatus · rotator cuff","function":"Starts lifting the arm out to the side and centres the shoulder joint.","note":"In an overhead squat, watch for a shrug or lean used to get the arms overhead.","points":"350 300 470 290 475 340 360 350"},{"id":"m-back-supraspinatus-1","slug":"supraspinatus","name":"Right · Supraspinatus · rotator cuff","function":"Starts lifting the arm out to the side and centres the shoulder joint.","note":"In an overhead squat, watch for a shrug or lean used to get the arms overhead.","points":"646 300 526 290 521 340 636 350"},{"id":"m-back-infraspinatus-0","slug":"infraspinatus","name":"Left · Infraspinatus · rotator cuff","function":"Rotates the arm outward and steadies the back of the shoulder.","note":"In a push-up, watch for elbows flaring wide or one shoulder sitting higher than the other.","points":"340 370 470 360 465 480 350 480"},{"id":"m-back-infraspinatus-1","slug":"infraspinatus","name":"Right · Infraspinatus · rotator cuff","function":"Rotates the arm outward and steadies the back of the shoulder.","note":"In a push-up, watch for elbows flaring wide or one shoulder sitting higher than the other.","points":"656 370 526 360 531 480 646 480"},{"id":"m-back-teres-minor-0","slug":"teres-minor","name":"Left · Teres minor · rotator cuff","function":"Rotates the arm outward and helps steady the shoulder joint.","note":"In a carry, watch whether the shoulder stays centred or rolls forward as grip tires.","points":"300 380 345 375 350 450 305 455"},{"id":"m-back-teres-minor-1","slug":"teres-minor","name":"Right · Teres minor · rotator cuff","function":"Rotates the arm outward and helps steady the shoulder joint.","note":"In a carry, watch whether the shoulder stays centred or rolls forward as grip tires.","points":"696 380 651 375 646 450 691 455"},{"id":"m-back-teres-major-0","slug":"teres-major","name":"Left · Teres major","function":"Pulls the arm down and in toward the body.","note":"In a carry or hinge, watch for even shoulder position as the load is held.","points":"305 460 350 455 355 520 310 525"},{"id":"m-back-teres-major-1","slug":"teres-major","name":"Right · Teres major","function":"Pulls the arm down and in toward the body.","note":"In a carry or hinge, watch for even shoulder position as the load is held.","points":"691 460 646 455 641 520 686 525"},{"id":"m-back-rhomboids-0","slug":"rhomboids","name":"Left · Rhomboids","function":"Pull the shoulder blades together and help control their downward glide.","note":"In a hinge, watch whether the upper back stays set or the blades drift apart under load.","points":"430 380 495 375 495 500 435 505"},{"id":"m-back-rhomboids-1","slug":"rhomboids","name":"Right · Rhomboids","function":"Pull the shoulder blades together and help control their downward glide.","note":"In a hinge, watch whether the upper back stays set or the blades drift apart under load.","points":"566 380 501 375 501 500 561 505"},{"id":"m-back-levator-scapulae-0","slug":"levator-scapulae","name":"Left · Levator scapulae","function":"Lifts the shoulder blade and helps turn the neck.","note":"In a carry, watch for one shoulder hiking higher than the other.","points":"425 230 470 225 478 310 432 320"},{"id":"m-back-levator-scapulae-1","slug":"levator-scapulae","name":"Right · Levator scapulae","function":"Lifts the shoulder blade and helps turn the neck.","note":"In a carry, watch for one shoulder hiking higher than the other.","points":"571 230 526 225 518 310 564 320"},{"id":"m-back-splenius-0","slug":"splenius","name":"Splenius · back of neck","function":"Extends the neck and helps turn the head.","note":"In a hip hinge, watch whether the head tips back instead of following the trunk.","points":"440 215 556 215 560 300 445 305"},{"id":"m-back-quadratus-lumborum-0","slug":"quadratus-lumborum","name":"Left · Quadratus lumborum","function":"Side-bends the trunk and helps steady the pelvis from the back.","note":"In a carry on one side, watch whether the trunk leans away from or toward the load.","points":"300 760 360 750 368 980 308 990"},{"id":"m-back-quadratus-lumborum-1","slug":"quadratus-lumborum","name":"Right · Quadratus lumborum","function":"Side-bends the trunk and helps steady the pelvis from the back.","note":"In a carry on one side, watch whether the trunk leans away from or toward the load.","points":"696 760 636 750 628 980 688 990"},{"id":"m-back-gluteus-medius-0","slug":"gluteus-medius","name":"Left · Gluteus medius · hip abductors","function":"Steadies the pelvis and moves the leg out to the side.","note":"In split stance, watch whether the pelvis stays level or drops on the free side.","points":"320 930 480 920 490 1010 330 1020"},{"id":"m-back-gluteus-medius-1","slug":"gluteus-medius","name":"Right · Gluteus medius · hip abductors","function":"Steadies the pelvis and moves the leg out to the side.","note":"In split stance, watch whether the pelvis stays level or drops on the free side.","points":"676 930 516 920 506 1010 666 1020"},{"id":"m-back-gluteus-minimus-0","slug":"gluteus-minimus","name":"Left · Gluteus minimus","function":"Helps steady the pelvis and turn the thigh inward.","note":"In split stance, watch pelvic level and whether the knee drifts inward.","points":"350 1010 470 1005 475 1080 355 1085"},{"id":"m-back-gluteus-minimus-1","slug":"gluteus-minimus","name":"Right · Gluteus minimus","function":"Helps steady the pelvis and turn the thigh inward.","note":"In split stance, watch pelvic level and whether the knee drifts inward.","points":"646 1010 526 1005 521 1080 641 1085"},{"id":"m-back-deep-hip-rotators-0","slug":"deep-hip-rotators","name":"Left · Deep hip rotators · piriformis","function":"Turn the thigh outward and help centre the hip joint.","note":"In a squat, watch foot and knee direction staying consistent through the movement.","points":"360 1060 480 1055 482 1115 365 1120"},{"id":"m-back-deep-hip-rotators-1","slug":"deep-hip-rotators","name":"Right · Deep hip rotators · piriformis","function":"Turn the thigh outward and help centre the hip joint.","note":"In a squat, watch foot and knee direction staying consistent through the movement.","points":"636 1060 516 1055 514 1115 631 1120"},{"id":"m-back-semimembranosus-0","slug":"semimembranosus","name":"Left · Semimembranosus","function":"Bends the knee and helps extend the hip from the inner back thigh.","note":"In a hip hinge, note any pulling reported deep on the inner back thigh.","points":"455 1280 495 1275 493 1560 458 1565"},{"id":"m-back-semimembranosus-1","slug":"semimembranosus","name":"Right · Semimembranosus","function":"Bends the knee and helps extend the hip from the inner back thigh.","note":"In a hip hinge, note any pulling reported deep on the inner back thigh.","points":"541 1280 501 1275 503 1560 538 1565"},{"id":"m-back-tibialis-posterior-0","slug":"tibialis-posterior","name":"Left · Tibialis posterior","function":"Supports the arch and turns the sole of the foot inward.","note":"In knee-to-wall and split stance, watch whether the arch holds or the foot rolls in.","points":"300 1750 360 1740 365 1950 305 1960"},{"id":"m-back-tibialis-posterior-1","slug":"tibialis-posterior","name":"Right · Tibialis posterior","function":"Supports the arch and turns the sole of the foot inward.","note":"In knee-to-wall and split stance, watch whether the arch holds or the foot rolls in.","points":"696 1750 636 1740 631 1950 691 1960"},{"id":"m-back-anconeus-0","slug":"anconeus","name":"Left · Anconeus","function":"Helps straighten the elbow and steady the forearm bones.","note":"In a push-up, watch for even elbow extension on both sides.","points":"240 800 285 795 290 850 245 855"},{"id":"m-back-anconeus-1","slug":"anconeus","name":"Right · Anconeus","function":"Helps straighten the elbow and steady the forearm bones.","note":"In a push-up, watch for even elbow extension on both sides.","points":"756 800 711 795 706 850 751 855"},{"id":"m-back-popliteus-0","slug":"popliteus","name":"Left · Popliteus","function":"Unlocks the knee from straight and helps steady it.","note":"In a squat, watch the first part of knee bend starting smoothly on both sides.","points":"330 1560 390 1555 392 1620 335 1625"},{"id":"m-back-popliteus-1","slug":"popliteus","name":"Right · Popliteus","function":"Unlocks the knee from straight and helps steady it.","note":"In a squat, watch the first part of knee bend starting smoothly on both sides.","points":"666 1560 606 1555 604 1620 661 1625"},{"id":"m-back-intercostals-0","slug":"intercostals","name":"Left · Intercostals · between the ribs","function":"Lift and lower the ribs for breathing and help brace the trunk.","note":"During any check, watch breathing pattern: chest, belly, or both, and whether the client holds their breath.","points":"290 430 350 440 345 600 295 610"},{"id":"m-back-intercostals-1","slug":"intercostals","name":"Right · Intercostals · between the ribs","function":"Lift and lower the ribs for breathing and help brace the trunk.","note":"During any check, watch breathing pattern: chest, belly, or both, and whether the client holds their breath.","points":"706 430 646 440 651 600 701 610"},{"id":"m-back-pelvic-floor-0","slug":"pelvic-floor","name":"Pelvic floor","function":"Forms the base of the trunk and works with breathing and bracing.","note":"You cannot see this group directly; note breath holding and bracing strategy during loaded checks.","points":"450 1130 546 1130 535 1190 461 1190"},{"id":"m-back-foot-intrinsics-0","slug":"foot-intrinsics","name":"Left · Foot intrinsics · sole of foot","function":"Small muscles that shape the arch and steady the toes.","note":"In split stance, watch whether the toes grip the floor or the arch collapses.","points":"270 2050 370 2045 375 2180 275 2190"},{"id":"m-back-foot-intrinsics-1","slug":"foot-intrinsics","name":"Right · Foot intrinsics · sole of foot","function":"Small muscles that shape the arch and steady the toes.","note":"In split stance, watch whether the toes grip the floor or the arch collapses.","points":"726 2050 626 2045 621 2180 721 2190"},{"id":"m-back-lateral-deltoid-0","slug":"lateral-deltoid","name":"Right · Lateral deltoid","function":"Lifts the arm out to the side.","note":"In an overhead squat, watch whether the arms reach overhead without the trunk leaning.","points":"790 420 835 430 830 540 785 530"},{"id":"m-back-lateral-deltoid-1","slug":"lateral-deltoid","name":"Left · Lateral deltoid","function":"Lifts the arm out to the side.","note":"In an overhead squat, watch whether the arms reach overhead without the trunk leaning.","points":"206 420 161 430 166 540 211 530"}]},"bones":{"front":[{"id":"b-front-frontal-0","slug":"frontal","name":"Frontal bone · forehead","function":"Forms the forehead and the roofs of the eye sockets.","note":"Part of the skull; note any client report of head knocks in the history screen rather than testing here.","points":"168 52 178 28 203 20 228 28 238 52 220 44 203 40 186 44"},{"id":"b-front-parietal-0","slug":"parietal","name":"Right · Parietal bone · top of skull","function":"Forms the top and upper sides of the skull.","note":"Part of the skull; included so the skull is more than one unnamed block.","points":"188 48 182 57 172 62 162 57 156 48 162 39 172 34 182 39"},{"id":"b-front-parietal-1","slug":"parietal","name":"Left · Parietal bone · top of skull","function":"Forms the top and upper sides of the skull.","note":"Part of the skull; included so the skull is more than one unnamed block.","points":"218 48 224 57 234 62 244 57 250 48 244 39 234 34 224 39"},{"id":"b-front-temporal-0","slug":"temporal","name":"Right · Temporal bone · side of skull","function":"Forms the lower side of the skull around the ear.","note":"The jaw joint sits just in front of the ear on this bone; see the TMJ in Joints.","points":"176 78 172 87 166 92 160 87 156 78 160 69 166 64 172 69"},{"id":"b-front-temporal-1","slug":"temporal","name":"Left · Temporal bone · side of skull","function":"Forms the lower side of the skull around the ear.","note":"The jaw joint sits just in front of the ear on this bone; see the TMJ in Joints.","points":"230 78 234 87 240 92 246 87 250 78 246 69 240 64 234 69"},{"id":"b-front-maxilla-0","slug":"maxilla","name":"Maxilla · upper jaw","function":"Forms the upper jaw and holds the upper teeth.","note":"Fixed to the skull; the moving jaw bone is the mandible below it.","points":"219 90 213 96 203 100 193 96 187 90 193 84 203 80 213 84"},{"id":"b-front-zygomatic-0","slug":"zygomatic","name":"Right · Zygomatic bone · cheekbone","function":"Forms the cheek and part of the eye socket.","note":"The masseter muscle passes just under this bone on its way to the jaw.","points":"183 84 179 88 174 91 169 88 165 84 169 80 174 77 179 80"},{"id":"b-front-zygomatic-1","slug":"zygomatic","name":"Left · Zygomatic bone · cheekbone","function":"Forms the cheek and part of the eye socket.","note":"The masseter muscle passes just under this bone on its way to the jaw.","points":"223 84 227 88 232 91 237 88 241 84 237 80 232 77 227 80"},{"id":"b-front-mandible-0","slug":"mandible","name":"Mandible · jaw bone","function":"The only moving bone of the skull; holds the lower teeth.","note":"Watch for jaw clenching under effort; the joint itself is in the Joints layer.","points":"231 111 220 118 203 123 186 118 175 111 186 104 203 99 220 104"},{"id":"b-front-hyoid-0","slug":"hyoid","name":"Hyoid bone","function":"A small floating bone in the front of the neck that anchors tongue and throat muscles.","note":"The only bone that does not joint with another bone; included for completeness.","points":"211 128 208 130 203 132 198 130 195 128 198 126 203 124 208 126"},{"id":"b-front-clavicle-0","slug":"clavicle","name":"Right · Clavicle · collarbone","function":"Struts the shoulder to the breastbone, holding the arm out from the trunk.","note":"In an overhead squat, watch shoulder position on both sides for even reach.","points":"181 142 165 145 151 153 153 159 169 157 183 150"},{"id":"b-front-clavicle-1","slug":"clavicle","name":"Left · Clavicle · collarbone","function":"Struts the shoulder to the breastbone, holding the arm out from the trunk.","note":"In an overhead squat, watch shoulder position on both sides for even reach.","points":"225 142 241 145 255 153 253 159 237 157 223 150"},{"id":"b-front-sternum-0","slug":"sternum","name":"Sternum · breastbone","function":"Flat bone down the centre of the chest; the ribs and collarbones attach here.","note":"The sternoclavicular joint at its top is in the Joints layer.","points":"198 162 195 188 199 214 207 214 211 188 208 162"},{"id":"b-front-ribs-0","slug":"ribs","name":"Ribs · rib cage","function":"Curved bones that protect the chest and give the trunk muscles their frame.","note":"Breathing pattern during checks tells you more than the bones themselves; watch chest movement.","points":"150 168 256 168 266 240 240 292 203 300 166 292 140 240"},{"id":"b-front-cervical-vertebrae-0","slug":"cervical-vertebrae","name":"Cervical vertebrae · neck bones","function":"Seven small vertebrae that carry the head and let it turn.","note":"Head position in hinges and carries is the practical read here.","points":"196 118 192 133 197 148 209 148 214 133 210 118"},{"id":"b-front-thoracic-vertebrae-0","slug":"thoracic-vertebrae","name":"Thoracic vertebrae · mid-back bones","function":"Twelve vertebrae of the mid and upper back; the ribs attach here.","note":"In a hinge, watch the mid-back holding its position as the hips move.","points":"194 158 191 228 196 298 210 298 215 228 212 158"},{"id":"b-front-lumbar-vertebrae-0","slug":"lumbar-vertebrae","name":"Lumbar vertebrae · low-back bones","function":"Five large vertebrae of the low back that carry the trunk’s load.","note":"In a hinge or carry, watch low-back position staying steady under load.","points":"194 304 189 328 195 352 211 352 217 328 212 304"},{"id":"b-front-sacrum-0","slug":"sacrum","name":"Sacrum","function":"The triangular bone at the base of the spine, wedged between the two halves of the pelvis.","note":"It passes trunk load into the pelvis; the SI joints sit at its sides.","points":"184 356 222 356 203 402"},{"id":"b-front-coccyx-0","slug":"coccyx","name":"Coccyx · tailbone","function":"The small final segment of the spine, below the sacrum.","note":"Pelvic floor muscles attach here; included for completeness.","points":"209 408 207 413 203 416 199 413 197 408 199 403 203 400 207 403"},{"id":"b-front-humerus-0","slug":"humerus","name":"Right · Humerus · upper arm bone","function":"Runs from shoulder to elbow; the arm’s main lever.","note":"In a push-up or carry, watch the arm staying in line as load rises.","points":"92 172 86 235 95 298 115 298 124 235 118 172"},{"id":"b-front-humerus-1","slug":"humerus","name":"Left · Humerus · upper arm bone","function":"Runs from shoulder to elbow; the arm’s main lever.","note":"In a push-up or carry, watch the arm staying in line as load rises.","points":"314 172 320 235 311 298 291 298 282 235 288 172"},{"id":"b-front-radius-0","slug":"radius","name":"Right · Radius · thumb-side forearm bone","function":"The forearm bone on the thumb side; it rotates around the ulna to turn the palm.","note":"In a carry, watch grip and wrist position as the forearm works.","points":"69 318 64 363 66 408 74 408 80 363 79 318"},{"id":"b-front-radius-1","slug":"radius","name":"Left · Radius · thumb-side forearm bone","function":"The forearm bone on the thumb side; it rotates around the ulna to turn the palm.","note":"In a carry, watch grip and wrist position as the forearm works.","points":"337 318 342 363 340 408 332 408 326 363 327 318"},{"id":"b-front-ulna-0","slug":"ulna","name":"Right · Ulna · little-finger-side forearm bone","function":"The forearm bone on the little-finger side; forms the main hinge of the elbow.","note":"Its top end is the point of the elbow you can feel.","points":"88 318 87 363 92 408 100 408 102 363 98 318"},{"id":"b-front-ulna-1","slug":"ulna","name":"Left · Ulna · little-finger-side forearm bone","function":"The forearm bone on the little-finger side; forms the main hinge of the elbow.","note":"Its top end is the point of the elbow you can feel.","points":"318 318 319 363 314 408 306 408 304 363 308 318"},{"id":"b-front-carpals-0","slug":"carpals","name":"Right · Carpals · wrist bones","function":"Eight small bones in two rows that form the wrist.","note":"They let the wrist bend and adapt its shape around a grip.","points":"108 428 100 435 88 439 76 435 68 428 76 421 88 417 100 421"},{"id":"b-front-carpals-1","slug":"carpals","name":"Left · Carpals · wrist bones","function":"Eight small bones in two rows that form the wrist.","note":"They let the wrist bend and adapt its shape around a grip.","points":"298 428 306 435 318 439 330 435 338 428 330 421 318 417 306 421"},{"id":"b-front-metacarpals-0","slug":"metacarpals","name":"Right · Metacarpals · hand bones","function":"Five bones forming the palm, one for each finger line.","note":"They shape the arch of the palm used in gripping.","points":"111 452 102 461 89 467 76 461 67 452 76 443 89 437 102 443"},{"id":"b-front-metacarpals-1","slug":"metacarpals","name":"Left · Metacarpals · hand bones","function":"Five bones forming the palm, one for each finger line.","note":"They shape the arch of the palm used in gripping.","points":"295 452 304 461 317 467 330 461 339 452 330 443 317 437 304 443"},{"id":"b-front-hand-phalanges-0","slug":"hand-phalanges","name":"Right · Phalanges · finger bones","function":"The fourteen small bones of the fingers and thumb.","note":"In a grip hold, watch whether all fingers share the work.","points":"114 484 105 494 91 501 77 494 68 484 77 474 91 467 105 474"},{"id":"b-front-hand-phalanges-1","slug":"hand-phalanges","name":"Left · Phalanges · finger bones","function":"The fourteen small bones of the fingers and thumb.","note":"In a grip hold, watch whether all fingers share the work.","points":"292 484 301 494 315 501 329 494 338 484 329 474 315 467 301 474"},{"id":"b-front-ilium-0","slug":"ilium","name":"Right · Ilium · upper pelvis","function":"The broad upper blade of the pelvis you can feel at the waist.","note":"Hip muscles attach across it; watch pelvic level in split stance.","points":"201 368 186 383 163 393 140 383 125 368 140 353 163 343 186 353"},{"id":"b-front-ilium-1","slug":"ilium","name":"Left · Ilium · upper pelvis","function":"The broad upper blade of the pelvis you can feel at the waist.","note":"Hip muscles attach across it; watch pelvic level in split stance.","points":"205 368 220 383 243 393 266 383 281 368 266 353 243 343 220 353"},{"id":"b-front-ischium-0","slug":"ischium","name":"Right · Ischium · sitting bone","function":"The lower back part of the pelvis you sit on.","note":"The hamstrings start here; hinge reports often point near it.","points":"196 406 190 414 181 419 172 414 166 406 172 398 181 393 190 398"},{"id":"b-front-ischium-1","slug":"ischium","name":"Left · Ischium · sitting bone","function":"The lower back part of the pelvis you sit on.","note":"The hamstrings start here; hinge reports often point near it.","points":"210 406 216 414 225 419 234 414 240 406 234 398 225 393 216 398"},{"id":"b-front-pubis-0","slug":"pubis","name":"Right · Pubis · front of pelvis","function":"The front part of the pelvis, meeting at the pubic symphysis.","note":"The adductors and abdominals attach near here.","points":"201 396 197 401 191 405 185 401 181 396 185 391 191 387 197 391"},{"id":"b-front-pubis-1","slug":"pubis","name":"Left · Pubis · front of pelvis","function":"The front part of the pelvis, meeting at the pubic symphysis.","note":"The adductors and abdominals attach near here.","points":"205 396 209 401 215 405 221 401 225 396 221 391 215 387 209 391"},{"id":"b-front-femur-0","slug":"femur","name":"Right · Femur · thigh bone","function":"The longest bone in the body, from hip to knee.","note":"In a squat, watch the thigh tracking in line with the foot.","points":"146 429 146 505 161 579 183 577 186 501 174 427"},{"id":"b-front-femur-1","slug":"femur","name":"Left · Femur · thigh bone","function":"The longest bone in the body, from hip to knee.","note":"In a squat, watch the thigh tracking in line with the foot.","points":"260 429 260 505 245 579 223 577 220 501 232 427"},{"id":"b-front-patella-0","slug":"patella","name":"Right · Patella · kneecap","function":"A small bone inside the quadriceps tendon that improves its leverage.","note":"In a squat, watch it tracking over the second toe.","points":"189 595 184 605 175 611 166 605 161 595 166 585 175 579 184 585"},{"id":"b-front-patella-1","slug":"patella","name":"Left · Patella · kneecap","function":"A small bone inside the quadriceps tendon that improves its leverage.","note":"In a squat, watch it tracking over the second toe.","points":"217 595 222 605 231 611 240 605 245 595 240 585 231 579 222 585"},{"id":"b-front-tibia-0","slug":"tibia","name":"Right · Tibia · shin bone","function":"The large inner lower-leg bone that carries weight from knee to ankle.","note":"In knee-to-wall, this is the bone whose angle you are watching.","points":"168 622 164 692 172 762 192 762 198 692 192 622"},{"id":"b-front-tibia-1","slug":"tibia","name":"Left · Tibia · shin bone","function":"The large inner lower-leg bone that carries weight from knee to ankle.","note":"In knee-to-wall, this is the bone whose angle you are watching.","points":"238 622 242 692 234 762 214 762 208 692 214 622"},{"id":"b-front-fibula-0","slug":"fibula","name":"Right · Fibula · outer lower-leg bone","function":"The thin outer lower-leg bone; carries little weight but anchors ankle ligaments and muscles.","note":"Its lower end forms the outer ankle bump.","points":"157 626 156 692 159 758 167 758 168 692 165 626"},{"id":"b-front-fibula-1","slug":"fibula","name":"Left · Fibula · outer lower-leg bone","function":"The thin outer lower-leg bone; carries little weight but anchors ankle ligaments and muscles.","note":"Its lower end forms the outer ankle bump.","points":"249 626 250 692 247 758 239 758 238 692 241 626"},{"id":"b-front-tarsals-0","slug":"tarsals","name":"Right · Tarsals · ankle and heel bones","function":"Seven bones including the heel bone and the talus that sits in the ankle joint.","note":"They form the back half of the foot and the ankle’s base.","points":"196 782 186 789 170 794 154 789 144 782 154 775 170 770 186 775"},{"id":"b-front-tarsals-1","slug":"tarsals","name":"Left · Tarsals · ankle and heel bones","function":"Seven bones including the heel bone and the talus that sits in the ankle joint.","note":"They form the back half of the foot and the ankle’s base.","points":"210 782 220 789 236 794 252 789 262 782 252 775 236 770 220 775"},{"id":"b-front-metatarsals-0","slug":"metatarsals","name":"Right · Metatarsals · midfoot bones","function":"Five long bones forming the middle of the foot.","note":"They carry load forward from the heel to the toes in walking.","points":"194 799 183 805 165 809 147 805 136 799 147 793 165 789 183 793"},{"id":"b-front-metatarsals-1","slug":"metatarsals","name":"Left · Metatarsals · midfoot bones","function":"Five long bones forming the middle of the foot.","note":"They carry load forward from the heel to the toes in walking.","points":"212 799 223 805 241 809 259 805 270 799 259 793 241 789 223 793"},{"id":"b-front-foot-phalanges-0","slug":"foot-phalanges","name":"Right · Phalanges · toe bones","function":"The fourteen small bones of the toes.","note":"In split stance, watch the toes staying long rather than clawing.","points":"192 813 180 818 162 821 144 818 132 813 144 808 162 805 180 808"},{"id":"b-front-foot-phalanges-1","slug":"foot-phalanges","name":"Left · Phalanges · toe bones","function":"The fourteen small bones of the toes.","note":"In split stance, watch the toes staying long rather than clawing.","points":"214 813 226 818 244 821 262 818 274 813 262 808 244 805 226 808"}],"back":[{"id":"b-back-parietal-0","slug":"parietal","name":"Parietal bone · top of skull","function":"Forms the top and upper sides of the skull.","note":"Part of the skull; included so the skull is more than one unnamed block.","points":"245 44 233 55 215 62 197 55 185 44 197 33 215 26 233 33"},{"id":"b-back-occipital-0","slug":"occipital","name":"Occipital bone · back of skull","function":"Forms the back and base of the skull, where it meets the top of the spine.","note":"The head balances on the spine here; see the atlanto-occipital joint in Joints.","points":"245 76 233 91 215 100 197 91 185 76 197 61 215 52 233 61"},{"id":"b-back-temporal-0","slug":"temporal","name":"Left · Temporal bone · side of skull","function":"Forms the lower side of the skull around the ear.","note":"The jaw joint sits just in front of the ear on this bone; see the TMJ in Joints.","points":"191 72 187 81 181 87 175 81 171 72 175 63 181 57 187 63"},{"id":"b-back-temporal-1","slug":"temporal","name":"Right · Temporal bone · side of skull","function":"Forms the lower side of the skull around the ear.","note":"The jaw joint sits just in front of the ear on this bone; see the TMJ in Joints.","points":"239 72 243 81 249 87 255 81 259 72 255 63 249 57 243 63"},{"id":"b-back-mandible-0","slug":"mandible","name":"Mandible · jaw bone","function":"The only moving bone of the skull; holds the lower teeth.","note":"Watch for jaw clenching under effort; the joint itself is in the Joints layer.","points":"239 108 230 114 215 118 200 114 191 108 200 102 215 98 230 102"},{"id":"b-back-scapula-0","slug":"scapula","name":"Left · Scapula · shoulder blade","function":"Flat triangular bone on the back of the ribs; the base the arm moves from.","note":"In a push-up, watch the blades glide rather than lift off the ribs.","points":"128 168 176 166 182 214 140 228 126 200"},{"id":"b-back-scapula-1","slug":"scapula","name":"Right · Scapula · shoulder blade","function":"Flat triangular bone on the back of the ribs; the base the arm moves from.","note":"In a push-up, watch the blades glide rather than lift off the ribs.","points":"302 168 254 166 248 214 290 228 304 200"},{"id":"b-back-ribs-0","slug":"ribs","name":"Ribs · rib cage","function":"Curved bones that protect the chest and give the trunk muscles their frame.","note":"Breathing pattern during checks tells you more than the bones themselves; watch chest movement.","points":"148 205 282 205 290 262 252 296 215 302 178 296 140 262"},{"id":"b-back-cervical-vertebrae-0","slug":"cervical-vertebrae","name":"Cervical vertebrae · neck bones","function":"Seven small vertebrae that carry the head and let it turn.","note":"Head position in hinges and carries is the practical read here.","points":"208 116 204 132 209 148 221 148 226 132 222 116"},{"id":"b-back-thoracic-vertebrae-0","slug":"thoracic-vertebrae","name":"Thoracic vertebrae · mid-back bones","function":"Twelve vertebrae of the mid and upper back; the ribs attach here.","note":"In a hinge, watch the mid-back holding its position as the hips move.","points":"206 158 203 226 208 294 222 294 227 226 224 158"},{"id":"b-back-lumbar-vertebrae-0","slug":"lumbar-vertebrae","name":"Lumbar vertebrae · low-back bones","function":"Five large vertebrae of the low back that carry the trunk’s load.","note":"In a hinge or carry, watch low-back position staying steady under load.","points":"206 300 201 325 207 350 223 350 229 325 224 300"},{"id":"b-back-sacrum-0","slug":"sacrum","name":"Sacrum","function":"The triangular bone at the base of the spine, wedged between the two halves of the pelvis.","note":"It passes trunk load into the pelvis; the SI joints sit at its sides.","points":"196 356 234 356 215 400"},{"id":"b-back-coccyx-0","slug":"coccyx","name":"Coccyx · tailbone","function":"The small final segment of the spine, below the sacrum.","note":"Pelvic floor muscles attach here; included for completeness.","points":"221 406 219 411 215 414 211 411 209 406 211 401 215 398 219 401"},{"id":"b-back-ilium-0","slug":"ilium","name":"Left · Ilium · upper pelvis","function":"The broad upper blade of the pelvis you can feel at the waist.","note":"Hip muscles attach across it; watch pelvic level in split stance.","points":"213 384 199 399 177 409 155 399 141 384 155 369 177 359 199 369"},{"id":"b-back-ilium-1","slug":"ilium","name":"Right · Ilium · upper pelvis","function":"The broad upper blade of the pelvis you can feel at the waist.","note":"Hip muscles attach across it; watch pelvic level in split stance.","points":"217 384 231 399 253 409 275 399 289 384 275 369 253 359 231 369"},{"id":"b-back-ischium-0","slug":"ischium","name":"Left · Ischium · sitting bone","function":"The lower back part of the pelvis you sit on.","note":"The hamstrings start here; hinge reports often point near it.","points":"208 420 202 428 193 433 184 428 178 420 184 412 193 407 202 412"},{"id":"b-back-ischium-1","slug":"ischium","name":"Right · Ischium · sitting bone","function":"The lower back part of the pelvis you sit on.","note":"The hamstrings start here; hinge reports often point near it.","points":"222 420 228 428 237 433 246 428 252 420 246 412 237 407 228 412"},{"id":"b-back-humerus-0","slug":"humerus","name":"Left · Humerus · upper arm bone","function":"Runs from shoulder to elbow; the arm’s main lever.","note":"In a push-up or carry, watch the arm staying in line as load rises.","points":"90 190 84 251 92 312 112 312 120 251 114 190"},{"id":"b-back-humerus-1","slug":"humerus","name":"Right · Humerus · upper arm bone","function":"Runs from shoulder to elbow; the arm’s main lever.","note":"In a push-up or carry, watch the arm staying in line as load rises.","points":"340 190 346 251 338 312 318 312 310 251 316 190"},{"id":"b-back-radius-0","slug":"radius","name":"Left · Radius · thumb-side forearm bone","function":"The forearm bone on the thumb side; it rotates around the ulna to turn the palm.","note":"In a carry, watch grip and wrist position as the forearm works.","points":"79 332 74 381 76 430 84 430 90 381 89 332"},{"id":"b-back-radius-1","slug":"radius","name":"Right · Radius · thumb-side forearm bone","function":"The forearm bone on the thumb side; it rotates around the ulna to turn the palm.","note":"In a carry, watch grip and wrist position as the forearm works.","points":"351 332 356 381 354 430 346 430 340 381 341 332"},{"id":"b-back-ulna-0","slug":"ulna","name":"Left · Ulna · little-finger-side forearm bone","function":"The forearm bone on the little-finger side; forms the main hinge of the elbow.","note":"Its top end is the point of the elbow you can feel.","points":"96 332 95 381 100 430 108 430 110 381 106 332"},{"id":"b-back-ulna-1","slug":"ulna","name":"Right · Ulna · little-finger-side forearm bone","function":"The forearm bone on the little-finger side; forms the main hinge of the elbow.","note":"Its top end is the point of the elbow you can feel.","points":"334 332 335 381 330 430 322 430 320 381 324 332"},{"id":"b-back-carpals-0","slug":"carpals","name":"Left · Carpals · wrist bones","function":"Eight small bones in two rows that form the wrist.","note":"They let the wrist bend and adapt its shape around a grip.","points":"113 444 105 451 93 455 81 451 73 444 81 437 93 433 105 437"},{"id":"b-back-carpals-1","slug":"carpals","name":"Right · Carpals · wrist bones","function":"Eight small bones in two rows that form the wrist.","note":"They let the wrist bend and adapt its shape around a grip.","points":"317 444 325 451 337 455 349 451 357 444 349 437 337 433 325 437"},{"id":"b-back-metacarpals-0","slug":"metacarpals","name":"Left · Metacarpals · hand bones","function":"Five bones forming the palm, one for each finger line.","note":"They shape the arch of the palm used in gripping.","points":"117 469 108 478 95 484 82 478 73 469 82 460 95 454 108 460"},{"id":"b-back-metacarpals-1","slug":"metacarpals","name":"Right · Metacarpals · hand bones","function":"Five bones forming the palm, one for each finger line.","note":"They shape the arch of the palm used in gripping.","points":"313 469 322 478 335 484 348 478 357 469 348 460 335 454 322 460"},{"id":"b-back-hand-phalanges-0","slug":"hand-phalanges","name":"Left · Phalanges · finger bones","function":"The fourteen small bones of the fingers and thumb.","note":"In a grip hold, watch whether all fingers share the work.","points":"119 496 110 506 96 513 82 506 73 496 82 486 96 479 110 486"},{"id":"b-back-hand-phalanges-1","slug":"hand-phalanges","name":"Right · Phalanges · finger bones","function":"The fourteen small bones of the fingers and thumb.","note":"In a grip hold, watch whether all fingers share the work.","points":"311 496 320 506 334 513 348 506 357 496 348 486 334 479 320 486"},{"id":"b-back-femur-0","slug":"femur","name":"Left · Femur · thigh bone","function":"The longest bone in the body, from hip to knee.","note":"In a squat, watch the thigh tracking in line with the foot.","points":"146 443 144 510 157 577 179 575 184 508 174 441"},{"id":"b-back-femur-1","slug":"femur","name":"Right · Femur · thigh bone","function":"The longest bone in the body, from hip to knee.","note":"In a squat, watch the thigh tracking in line with the foot.","points":"284 443 286 510 273 577 251 575 246 508 256 441"},{"id":"b-back-tibia-0","slug":"tibia","name":"Left · Tibia · shin bone","function":"The large inner lower-leg bone that carries weight from knee to ankle.","note":"In knee-to-wall, this is the bone whose angle you are watching.","points":"172 622 168 691 176 760 196 760 202 691 196 622"},{"id":"b-back-tibia-1","slug":"tibia","name":"Right · Tibia · shin bone","function":"The large inner lower-leg bone that carries weight from knee to ankle.","note":"In knee-to-wall, this is the bone whose angle you are watching.","points":"258 622 262 691 254 760 234 760 228 691 234 622"},{"id":"b-back-fibula-0","slug":"fibula","name":"Left · Fibula · outer lower-leg bone","function":"The thin outer lower-leg bone; carries little weight but anchors ankle ligaments and muscles.","note":"Its lower end forms the outer ankle bump.","points":"162 626 160 691 163 756 171 756 173 691 170 626"},{"id":"b-back-fibula-1","slug":"fibula","name":"Right · Fibula · outer lower-leg bone","function":"The thin outer lower-leg bone; carries little weight but anchors ankle ligaments and muscles.","note":"Its lower end forms the outer ankle bump.","points":"268 626 270 691 267 756 259 756 257 691 260 626"},{"id":"b-back-tarsals-0","slug":"tarsals","name":"Left · Tarsals · ankle and heel bones","function":"Seven bones including the heel bone and the talus that sits in the ankle joint.","note":"They form the back half of the foot and the ankle’s base.","points":"192 786 182 793 166 797 150 793 140 786 150 779 166 775 182 779"},{"id":"b-back-tarsals-1","slug":"tarsals","name":"Right · Tarsals · ankle and heel bones","function":"Seven bones including the heel bone and the talus that sits in the ankle joint.","note":"They form the back half of the foot and the ankle’s base.","points":"238 786 248 793 264 797 280 793 290 786 280 779 264 775 248 779"},{"id":"b-back-metatarsals-0","slug":"metatarsals","name":"Left · Metatarsals · midfoot bones","function":"Five long bones forming the middle of the foot.","note":"They carry load forward from the heel to the toes in walking.","points":"190 801 179 806 162 810 145 806 134 801 145 796 162 792 179 796"},{"id":"b-back-metatarsals-1","slug":"metatarsals","name":"Right · Metatarsals · midfoot bones","function":"Five long bones forming the middle of the foot.","note":"They carry load forward from the heel to the toes in walking.","points":"240 801 251 806 268 810 285 806 296 801 285 796 268 792 251 796"},{"id":"b-back-foot-phalanges-0","slug":"foot-phalanges","name":"Left · Phalanges · toe bones","function":"The fourteen small bones of the toes.","note":"In split stance, watch the toes staying long rather than clawing.","points":"189 813 178 818 160 821 142 818 131 813 142 808 160 805 178 808"},{"id":"b-back-foot-phalanges-1","slug":"foot-phalanges","name":"Right · Phalanges · toe bones","function":"The fourteen small bones of the toes.","note":"In split stance, watch the toes staying long rather than clawing.","points":"241 813 252 818 270 821 288 818 299 813 288 808 270 805 252 808"}]},"joints":{"front":[{"id":"j-front-atlanto-occipital-0","slug":"atlanto-occipital","name":"Atlanto-occipital joint · skull on spine","function":"Where the skull rests on the first neck vertebra; the nodding joint.","note":"In a hinge, watch the head nodding or tipping rather than following the trunk.","points":"214 116 210 120 203 123 196 120 192 116 196 112 203 109 210 112"},{"id":"j-front-atlanto-axial-0","slug":"atlanto-axial","name":"Atlanto-axial joint · top of neck","function":"The pivot between the first two neck vertebrae; provides much of head turning.","note":"Watch head turns staying even to both sides when the client looks around.","points":"213 129 209 133 203 136 197 133 193 129 197 125 203 122 209 125"},{"id":"j-front-tmj-0","slug":"tmj","name":"Right · Temporomandibular joint · jaw","function":"The jaw joint just in front of the ear.","note":"Watch for clenching under effort; note any jaw reports in the client’s words.","points":"185 104 181 109 176 113 171 109 167 104 171 99 176 95 181 99"},{"id":"j-front-tmj-1","slug":"tmj","name":"Left · Temporomandibular joint · jaw","function":"The jaw joint just in front of the ear.","note":"Watch for clenching under effort; note any jaw reports in the client’s words.","points":"221 104 225 109 230 113 235 109 239 104 235 99 230 95 225 99"},{"id":"j-front-shoulder-0","slug":"shoulder","name":"Right · Shoulder · glenohumeral joint","function":"The ball-and-socket joint of the upper arm and shoulder blade.","note":"In an overhead squat, watch reach and evenness on both sides.","points":"134 178 128 188 118 194 108 188 102 178 108 168 118 162 128 168"},{"id":"j-front-shoulder-1","slug":"shoulder","name":"Left · Shoulder · glenohumeral joint","function":"The ball-and-socket joint of the upper arm and shoulder blade.","note":"In an overhead squat, watch reach and evenness on both sides.","points":"272 178 278 188 288 194 298 188 304 178 298 168 288 162 278 168"},{"id":"j-front-acromioclavicular-0","slug":"acromioclavicular","name":"Right · Acromioclavicular joint · AC joint","function":"The small joint where the collarbone meets the shoulder blade at the point of the shoulder.","note":"Clients point to the very top of the shoulder for this one.","points":"150 157 146 161 141 163 136 161 132 157 136 153 141 151 146 153"},{"id":"j-front-acromioclavicular-1","slug":"acromioclavicular","name":"Left · Acromioclavicular joint · AC joint","function":"The small joint where the collarbone meets the shoulder blade at the point of the shoulder.","note":"Clients point to the very top of the shoulder for this one.","points":"256 157 260 161 265 163 270 161 274 157 270 153 265 151 260 153"},{"id":"j-front-sternoclavicular-0","slug":"sternoclavicular","name":"Right · Sternoclavicular joint · SC joint","function":"Where the collarbone meets the breastbone; the arm’s only bony link to the trunk.","note":"Every arm movement passes some motion through here.","points":"197 150 194 154 189 156 184 154 181 150 184 146 189 144 194 146"},{"id":"j-front-sternoclavicular-1","slug":"sternoclavicular","name":"Left · Sternoclavicular joint · SC joint","function":"Where the collarbone meets the breastbone; the arm’s only bony link to the trunk.","note":"Every arm movement passes some motion through here.","points":"209 150 212 154 217 156 222 154 225 150 222 146 217 144 212 146"},{"id":"j-front-elbow-0","slug":"elbow","name":"Right · Elbow joint","function":"The hinge between the upper arm and forearm bones.","note":"In a push-up, watch even bending and straightening on both sides.","points":"96 305 91 313 83 318 75 313 70 305 75 297 83 292 91 297"},{"id":"j-front-elbow-1","slug":"elbow","name":"Left · Elbow joint","function":"The hinge between the upper arm and forearm bones.","note":"In a push-up, watch even bending and straightening on both sides.","points":"310 305 315 313 323 318 331 313 336 305 331 297 323 292 315 297"},{"id":"j-front-radioulnar-0","slug":"radioulnar","name":"Right · Radioulnar joints · forearm rotation","function":"The joints at both ends of the radius and ulna that let the palm turn up and down.","note":"In a carry, watch which grip position the client chooses and holds best.","points":"89 362 85 370 80 375 75 370 71 362 75 354 80 349 85 354"},{"id":"j-front-radioulnar-1","slug":"radioulnar","name":"Left · Radioulnar joints · forearm rotation","function":"The joints at both ends of the radius and ulna that let the palm turn up and down.","note":"In a carry, watch which grip position the client chooses and holds best.","points":"317 362 321 370 326 375 331 370 335 362 331 354 326 349 321 354"},{"id":"j-front-wrist-0","slug":"wrist","name":"Right · Wrist joint","function":"The joint between the forearm and the wrist bones.","note":"In a push-up, watch wrist position and comfort under load.","points":"91 421 86 428 79 433 72 428 67 421 72 414 79 409 86 414"},{"id":"j-front-wrist-1","slug":"wrist","name":"Left · Wrist joint","function":"The joint between the forearm and the wrist bones.","note":"In a push-up, watch wrist position and comfort under load.","points":"315 421 320 428 327 433 334 428 339 421 334 414 327 409 320 414"},{"id":"j-front-metacarpophalangeal-0","slug":"metacarpophalangeal","name":"Right · Knuckle joints · MCP","function":"The knuckles where the fingers meet the hand.","note":"In a grip hold, watch all knuckles sharing the close.","points":"109 464 101 469 89 472 77 469 69 464 77 459 89 456 101 459"},{"id":"j-front-metacarpophalangeal-1","slug":"metacarpophalangeal","name":"Left · Knuckle joints · MCP","function":"The knuckles where the fingers meet the hand.","note":"In a grip hold, watch all knuckles sharing the close.","points":"297 464 305 469 317 472 329 469 337 464 329 459 317 456 305 459"},{"id":"j-front-interphalangeal-hand-0","slug":"interphalangeal-hand","name":"Right · Finger joints · IP","function":"The small hinges along each finger and the thumb.","note":"In a grip hold, watch for fingers that stay stiff or avoid closing.","points":"111 490 103 496 91 500 79 496 71 490 79 484 91 480 103 484"},{"id":"j-front-interphalangeal-hand-1","slug":"interphalangeal-hand","name":"Left · Finger joints · IP","function":"The small hinges along each finger and the thumb.","note":"In a grip hold, watch for fingers that stay stiff or avoid closing.","points":"295 490 303 496 315 500 327 496 335 490 327 484 315 480 303 484"},{"id":"j-front-thumb-cmc-0","slug":"thumb-cmc","name":"Right · Thumb base joint · CMC","function":"The saddle joint at the base of the thumb that lets it oppose the fingers.","note":"Key to grip strength; watch the thumb wrapping fully in a hold.","points":"78 446 75 451 70 454 65 451 62 446 65 441 70 438 75 441"},{"id":"j-front-thumb-cmc-1","slug":"thumb-cmc","name":"Left · Thumb base joint · CMC","function":"The saddle joint at the base of the thumb that lets it oppose the fingers.","note":"Key to grip strength; watch the thumb wrapping fully in a hold.","points":"328 446 331 451 336 454 341 451 344 446 341 441 336 438 331 441"},{"id":"j-front-thoracic-joints-0","slug":"thoracic-joints","name":"Thoracic spinal joints · mid-back","function":"The chain of small joints between the mid-back vertebrae.","note":"In a hinge, watch the mid-back moving as a controlled unit.","points":"196 168 194 230 198 292 208 292 212 230 210 168"},{"id":"j-front-lumbar-joints-0","slug":"lumbar-joints","name":"Lumbar spinal joints · low-back","function":"The joints between the low-back vertebrae and their discs.","note":"In a hinge, watch the low back holding position while the hips move.","points":"196 308 194 329 198 350 208 350 212 329 210 308"},{"id":"j-front-sacroiliac-0","slug":"sacroiliac","name":"Right · Sacroiliac joint · SI region","function":"Transfers load between the base of the spine and the pelvis with very little movement.","note":"Observe overall pelvic control in split stance; do not infer SI movement from the screen.","points":"192 378 189 387 184 392 179 387 176 378 179 369 184 364 189 369"},{"id":"j-front-sacroiliac-1","slug":"sacroiliac","name":"Left · Sacroiliac joint · SI region","function":"Transfers load between the base of the spine and the pelvis with very little movement.","note":"Observe overall pelvic control in split stance; do not infer SI movement from the screen.","points":"214 378 217 387 222 392 227 387 230 378 227 369 222 364 217 369"},{"id":"j-front-pubic-symphysis-0","slug":"pubic-symphysis","name":"Pubic symphysis","function":"The midline joint at the front of the pelvis, a disc of cartilage with tiny movement.","note":"Note any front-of-pelvis reports in split stance in the client’s words.","points":"210 400 207 405 203 409 199 405 196 400 199 395 203 391 207 395"},{"id":"j-front-hip-0","slug":"hip","name":"Right · Hip joint","function":"The ball-and-socket joint of the thigh bone and pelvis.","note":"In a squat, watch depth and evenness; in split stance, watch the trailing hip opening.","points":"167 412 161 422 151 429 141 422 135 412 141 402 151 395 161 402"},{"id":"j-front-hip-1","slug":"hip","name":"Left · Hip joint","function":"The ball-and-socket joint of the thigh bone and pelvis.","note":"In a squat, watch depth and evenness; in split stance, watch the trailing hip opening.","points":"239 412 245 422 255 429 265 422 271 412 265 402 255 395 245 402"},{"id":"j-front-knee-0","slug":"knee","name":"Right · Knee joint","function":"The hinge between thigh and shin, with a small amount of rotation.","note":"In a squat, watch the knee tracking in line with the foot.","points":"191 596 185 606 175 613 165 606 159 596 165 586 175 579 185 586"},{"id":"j-front-knee-1","slug":"knee","name":"Left · Knee joint","function":"The hinge between thigh and shin, with a small amount of rotation.","note":"In a squat, watch the knee tracking in line with the foot.","points":"215 596 221 606 231 613 241 606 247 596 241 586 231 579 221 586"},{"id":"j-front-patellofemoral-0","slug":"patellofemoral","name":"Right · Patellofemoral joint · kneecap joint","function":"Where the kneecap glides against the thigh bone as the knee bends.","note":"In a squat, watch smooth kneecap travel and note any front-of-knee reports.","points":"186 590 182 597 175 601 168 597 164 590 168 583 175 579 182 583"},{"id":"j-front-patellofemoral-1","slug":"patellofemoral","name":"Left · Patellofemoral joint · kneecap joint","function":"Where the kneecap glides against the thigh bone as the knee bends.","note":"In a squat, watch smooth kneecap travel and note any front-of-knee reports.","points":"220 590 224 597 231 601 238 597 242 590 238 583 231 579 224 583"},{"id":"j-front-tibiofibular-0","slug":"tibiofibular","name":"Right · Tibiofibular joint · upper shin","function":"The small joint between the tibia and fibula just below the outer knee.","note":"Mostly a completeness entry; it allows tiny movement for the ankle.","points":"170 624 167 629 163 633 159 629 156 624 159 619 163 615 167 619"},{"id":"j-front-tibiofibular-1","slug":"tibiofibular","name":"Left · Tibiofibular joint · upper shin","function":"The small joint between the tibia and fibula just below the outer knee.","note":"Mostly a completeness entry; it allows tiny movement for the ankle.","points":"236 624 239 629 243 633 247 629 250 624 247 619 243 615 239 619"},{"id":"j-front-ankle-0","slug":"ankle","name":"Right · Ankle · talocrural joint","function":"The hinge between the shin bones and the talus of the foot.","note":"Knee-to-wall measures its practical range; compare sides with the heel down.","points":"194 772 189 780 181 785 173 780 168 772 173 764 181 759 189 764"},{"id":"j-front-ankle-1","slug":"ankle","name":"Left · Ankle · talocrural joint","function":"The hinge between the shin bones and the talus of the foot.","note":"Knee-to-wall measures its practical range; compare sides with the heel down.","points":"212 772 217 780 225 785 233 780 238 772 233 764 225 759 217 764"},{"id":"j-front-subtalar-0","slug":"subtalar","name":"Right · Subtalar joint · under the ankle","function":"The joint under the ankle that lets the foot roll in and out to adapt to the ground.","note":"In split stance, watch the foot adapting without the arch collapsing.","points":"192 787 188 791 181 794 174 791 170 787 174 783 181 780 188 783"},{"id":"j-front-subtalar-1","slug":"subtalar","name":"Left · Subtalar joint · under the ankle","function":"The joint under the ankle that lets the foot roll in and out to adapt to the ground.","note":"In split stance, watch the foot adapting without the arch collapsing.","points":"214 787 218 791 225 794 232 791 236 787 232 783 225 780 218 783"},{"id":"j-front-midfoot-joints-0","slug":"midfoot-joints","name":"Right · Midfoot joints","function":"The chain of joints through the middle of the foot that lets it be both flexible and stiff.","note":"In walking and split stance, watch the foot staying a firm base at push-off.","points":"192 797 183 801 168 804 153 801 144 797 153 793 168 790 183 793"},{"id":"j-front-midfoot-joints-1","slug":"midfoot-joints","name":"Left · Midfoot joints","function":"The chain of joints through the middle of the foot that lets it be both flexible and stiff.","note":"In walking and split stance, watch the foot staying a firm base at push-off.","points":"214 797 223 801 238 804 253 801 262 797 253 793 238 790 223 793"},{"id":"j-front-metatarsophalangeal-0","slug":"metatarsophalangeal","name":"Right · Toe knuckle joints · MTP","function":"The joints where the toes meet the foot; they bend as the heel rises in walking.","note":"In split stance, watch the back foot bending at the toes as weight shifts.","points":"190 809 179 813 163 815 147 813 136 809 147 805 163 803 179 805"},{"id":"j-front-metatarsophalangeal-1","slug":"metatarsophalangeal","name":"Left · Toe knuckle joints · MTP","function":"The joints where the toes meet the foot; they bend as the heel rises in walking.","note":"In split stance, watch the back foot bending at the toes as weight shifts.","points":"216 809 227 813 243 815 259 813 270 809 259 805 243 803 227 805"},{"id":"j-front-interphalangeal-foot-0","slug":"interphalangeal-foot","name":"Right · Toe joints · IP","function":"The small hinges along each toe.","note":"Watch for toes clawing or staying stiff during balance work.","points":"188 819 177 822 161 824 145 822 134 819 145 816 161 814 177 816"},{"id":"j-front-interphalangeal-foot-1","slug":"interphalangeal-foot","name":"Left · Toe joints · IP","function":"The small hinges along each toe.","note":"Watch for toes clawing or staying stiff during balance work.","points":"218 819 229 822 245 824 261 822 272 819 261 816 245 814 229 816"}],"back":[{"id":"j-back-atlanto-occipital-0","slug":"atlanto-occipital","name":"Atlanto-occipital joint · skull on spine","function":"Where the skull rests on the first neck vertebra; the nodding joint.","note":"In a hinge, watch the head nodding or tipping rather than following the trunk.","points":"226 116 222 120 215 123 208 120 204 116 208 112 215 109 222 112"},{"id":"j-back-atlanto-axial-0","slug":"atlanto-axial","name":"Atlanto-axial joint · top of neck","function":"The pivot between the first two neck vertebrae; provides much of head turning.","note":"Watch head turns staying even to both sides when the client looks around.","points":"225 129 221 133 215 136 209 133 205 129 209 125 215 122 221 125"},{"id":"j-back-shoulder-0","slug":"shoulder","name":"Left · Shoulder · glenohumeral joint","function":"The ball-and-socket joint of the upper arm and shoulder blade.","note":"In an overhead squat, watch reach and evenness on both sides.","points":"131 178 125 188 115 194 105 188 99 178 105 168 115 162 125 168"},{"id":"j-back-shoulder-1","slug":"shoulder","name":"Right · Shoulder · glenohumeral joint","function":"The ball-and-socket joint of the upper arm and shoulder blade.","note":"In an overhead squat, watch reach and evenness on both sides.","points":"299 178 305 188 315 194 325 188 331 178 325 168 315 162 305 168"},{"id":"j-back-acromioclavicular-0","slug":"acromioclavicular","name":"Left · Acromioclavicular joint · AC joint","function":"The small joint where the collarbone meets the shoulder blade at the point of the shoulder.","note":"Clients point to the very top of the shoulder for this one.","points":"147 157 143 161 138 163 133 161 129 157 133 153 138 151 143 153"},{"id":"j-back-acromioclavicular-1","slug":"acromioclavicular","name":"Right · Acromioclavicular joint · AC joint","function":"The small joint where the collarbone meets the shoulder blade at the point of the shoulder.","note":"Clients point to the very top of the shoulder for this one.","points":"283 157 287 161 292 163 297 161 301 157 297 153 292 151 287 153"},{"id":"j-back-elbow-0","slug":"elbow","name":"Left · Elbow joint","function":"The hinge between the upper arm and forearm bones.","note":"In a push-up, watch even bending and straightening on both sides.","points":"111 323 106 332 97 337 88 332 83 323 88 314 97 309 106 314"},{"id":"j-back-elbow-1","slug":"elbow","name":"Right · Elbow joint","function":"The hinge between the upper arm and forearm bones.","note":"In a push-up, watch even bending and straightening on both sides.","points":"319 323 324 332 333 337 342 332 347 323 342 314 333 309 324 314"},{"id":"j-back-radioulnar-0","slug":"radioulnar","name":"Left · Radioulnar joints · forearm rotation","function":"The joints at both ends of the radius and ulna that let the palm turn up and down.","note":"In a carry, watch which grip position the client chooses and holds best.","points":"99 382 95 390 90 395 85 390 81 382 85 374 90 369 95 374"},{"id":"j-back-radioulnar-1","slug":"radioulnar","name":"Right · Radioulnar joints · forearm rotation","function":"The joints at both ends of the radius and ulna that let the palm turn up and down.","note":"In a carry, watch which grip position the client chooses and holds best.","points":"331 382 335 390 340 395 345 390 349 382 345 374 340 369 335 374"},{"id":"j-back-wrist-0","slug":"wrist","name":"Left · Wrist joint","function":"The joint between the forearm and the wrist bones.","note":"In a push-up, watch wrist position and comfort under load.","points":"99 437 94 444 87 449 80 444 75 437 80 430 87 425 94 430"},{"id":"j-back-wrist-1","slug":"wrist","name":"Right · Wrist joint","function":"The joint between the forearm and the wrist bones.","note":"In a push-up, watch wrist position and comfort under load.","points":"331 437 336 444 343 449 350 444 355 437 350 430 343 425 336 430"},{"id":"j-back-metacarpophalangeal-0","slug":"metacarpophalangeal","name":"Left · Knuckle joints · MCP","function":"The knuckles where the fingers meet the hand.","note":"In a grip hold, watch all knuckles sharing the close.","points":"115 476 107 481 95 484 83 481 75 476 83 471 95 468 107 471"},{"id":"j-back-metacarpophalangeal-1","slug":"metacarpophalangeal","name":"Right · Knuckle joints · MCP","function":"The knuckles where the fingers meet the hand.","note":"In a grip hold, watch all knuckles sharing the close.","points":"315 476 323 481 335 484 347 481 355 476 347 471 335 468 323 471"},{"id":"j-back-interphalangeal-hand-0","slug":"interphalangeal-hand","name":"Left · Finger joints · IP","function":"The small hinges along each finger and the thumb.","note":"In a grip hold, watch for fingers that stay stiff or avoid closing.","points":"116 500 108 506 96 510 84 506 76 500 84 494 96 490 108 494"},{"id":"j-back-interphalangeal-hand-1","slug":"interphalangeal-hand","name":"Right · Finger joints · IP","function":"The small hinges along each finger and the thumb.","note":"In a grip hold, watch for fingers that stay stiff or avoid closing.","points":"314 500 322 506 334 510 346 506 354 500 346 494 334 490 322 494"},{"id":"j-back-thumb-cmc-0","slug":"thumb-cmc","name":"Left · Thumb base joint · CMC","function":"The saddle joint at the base of the thumb that lets it oppose the fingers.","note":"Key to grip strength; watch the thumb wrapping fully in a hold.","points":"84 458 81 463 76 466 71 463 68 458 71 453 76 450 81 453"},{"id":"j-back-thumb-cmc-1","slug":"thumb-cmc","name":"Right · Thumb base joint · CMC","function":"The saddle joint at the base of the thumb that lets it oppose the fingers.","note":"Key to grip strength; watch the thumb wrapping fully in a hold.","points":"346 458 349 463 354 466 359 463 362 458 359 453 354 450 349 453"},{"id":"j-back-thoracic-joints-0","slug":"thoracic-joints","name":"Thoracic spinal joints · mid-back","function":"The chain of small joints between the mid-back vertebrae.","note":"In a hinge, watch the mid-back moving as a controlled unit.","points":"208 168 206 229 210 290 220 290 224 229 222 168"},{"id":"j-back-lumbar-joints-0","slug":"lumbar-joints","name":"Lumbar spinal joints · low-back","function":"The joints between the low-back vertebrae and their discs.","note":"In a hinge, watch the low back holding position while the hips move.","points":"208 306 206 327 210 348 220 348 224 327 222 306"},{"id":"j-back-sacroiliac-0","slug":"sacroiliac","name":"Left · Sacroiliac joint · SI region","function":"Transfers load between the base of the spine and the pelvis with very little movement.","note":"Observe overall pelvic control in split stance; do not infer SI movement from the screen.","points":"208 373 204 383 199 389 194 383 190 373 194 363 199 357 204 363"},{"id":"j-back-sacroiliac-1","slug":"sacroiliac","name":"Right · Sacroiliac joint · SI region","function":"Transfers load between the base of the spine and the pelvis with very little movement.","note":"Observe overall pelvic control in split stance; do not infer SI movement from the screen.","points":"222 373 226 383 231 389 236 383 240 373 236 363 231 357 226 363"},{"id":"j-back-hip-0","slug":"hip","name":"Left · Hip joint","function":"The ball-and-socket joint of the thigh bone and pelvis.","note":"In a squat, watch depth and evenness; in split stance, watch the trailing hip opening.","points":"173 412 167 422 157 429 147 422 141 412 147 402 157 395 167 402"},{"id":"j-back-hip-1","slug":"hip","name":"Right · Hip joint","function":"The ball-and-socket joint of the thigh bone and pelvis.","note":"In a squat, watch depth and evenness; in split stance, watch the trailing hip opening.","points":"257 412 263 422 273 429 283 422 289 412 283 402 273 395 263 402"},{"id":"j-back-knee-0","slug":"knee","name":"Left · Knee joint","function":"The hinge between thigh and shin, with a small amount of rotation.","note":"In a squat, watch the knee tracking in line with the foot.","points":"198 596 192 606 182 613 172 606 166 596 172 586 182 579 192 586"},{"id":"j-back-knee-1","slug":"knee","name":"Right · Knee joint","function":"The hinge between thigh and shin, with a small amount of rotation.","note":"In a squat, watch the knee tracking in line with the foot.","points":"232 596 238 606 248 613 258 606 264 596 258 586 248 579 238 586"},{"id":"j-back-tibiofibular-0","slug":"tibiofibular","name":"Left · Tibiofibular joint · upper shin","function":"The small joint between the tibia and fibula just below the outer knee.","note":"Mostly a completeness entry; it allows tiny movement for the ankle.","points":"175 624 172 629 168 633 164 629 161 624 164 619 168 615 172 619"},{"id":"j-back-tibiofibular-1","slug":"tibiofibular","name":"Right · Tibiofibular joint · upper shin","function":"The small joint between the tibia and fibula just below the outer knee.","note":"Mostly a completeness entry; it allows tiny movement for the ankle.","points":"255 624 258 629 262 633 266 629 269 624 266 619 262 615 258 619"},{"id":"j-back-ankle-0","slug":"ankle","name":"Left · Ankle · talocrural joint","function":"The hinge between the shin bones and the talus of the foot.","note":"Knee-to-wall measures its practical range; compare sides with the heel down.","points":"194 772 189 780 181 785 173 780 168 772 173 764 181 759 189 764"},{"id":"j-back-ankle-1","slug":"ankle","name":"Right · Ankle · talocrural joint","function":"The hinge between the shin bones and the talus of the foot.","note":"Knee-to-wall measures its practical range; compare sides with the heel down.","points":"236 772 241 780 249 785 257 780 262 772 257 764 249 759 241 764"},{"id":"j-back-subtalar-0","slug":"subtalar","name":"Left · Subtalar joint · under the ankle","function":"The joint under the ankle that lets the foot roll in and out to adapt to the ground.","note":"In split stance, watch the foot adapting without the arch collapsing.","points":"192 787 188 791 181 794 174 791 170 787 174 783 181 780 188 783"},{"id":"j-back-subtalar-1","slug":"subtalar","name":"Right · Subtalar joint · under the ankle","function":"The joint under the ankle that lets the foot roll in and out to adapt to the ground.","note":"In split stance, watch the foot adapting without the arch collapsing.","points":"238 787 242 791 249 794 256 791 260 787 256 783 249 780 242 783"},{"id":"j-back-midfoot-joints-0","slug":"midfoot-joints","name":"Left · Midfoot joints","function":"The chain of joints through the middle of the foot that lets it be both flexible and stiff.","note":"In walking and split stance, watch the foot staying a firm base at push-off.","points":"188 799 179 803 164 806 149 803 140 799 149 795 164 792 179 795"},{"id":"j-back-midfoot-joints-1","slug":"midfoot-joints","name":"Right · Midfoot joints","function":"The chain of joints through the middle of the foot that lets it be both flexible and stiff.","note":"In walking and split stance, watch the foot staying a firm base at push-off.","points":"242 799 251 803 266 806 281 803 290 799 281 795 266 792 251 795"},{"id":"j-back-metatarsophalangeal-0","slug":"metatarsophalangeal","name":"Left · Toe knuckle joints · MTP","function":"The joints where the toes meet the foot; they bend as the heel rises in walking.","note":"In split stance, watch the back foot bending at the toes as weight shifts.","points":"187 810 176 814 160 816 144 814 133 810 144 806 160 804 176 806"},{"id":"j-back-metatarsophalangeal-1","slug":"metatarsophalangeal","name":"Right · Toe knuckle joints · MTP","function":"The joints where the toes meet the foot; they bend as the heel rises in walking.","note":"In split stance, watch the back foot bending at the toes as weight shifts.","points":"243 810 254 814 270 816 286 814 297 810 286 806 270 804 254 806"},{"id":"j-back-interphalangeal-foot-0","slug":"interphalangeal-foot","name":"Left · Toe joints · IP","function":"The small hinges along each toe.","note":"Watch for toes clawing or staying stiff during balance work.","points":"185 819 174 822 158 824 142 822 131 819 142 816 158 814 174 816"},{"id":"j-back-interphalangeal-foot-1","slug":"interphalangeal-foot","name":"Right · Toe joints · IP","function":"The small hinges along each toe.","note":"Watch for toes clawing or staying stiff during balance work.","points":"245 819 256 822 272 824 288 822 299 819 288 816 272 814 256 816"}]}};
const ANATOMY_INFO = {
"muscles": {
"chest": {
"desc": "The pectoralis major is the big fan-shaped muscle across the front of the chest. It pulls the upper arm forward, across the body and in toward the midline, which is the pressing and hugging pattern. It works with the front of the shoulder and the triceps on every push.",
"feel": "Clients often describe tightness across the front of the chest after long days at a desk, or a pinch at the front of the shoulder when they press. Many simply feel weak and shaky when they first try a push-up.",
"look": "In the push-up, look for a controlled lower, elbows tracking at a comfortable angle, and an even press with no side finishing first. In the overhead squat, watch whether the arms drift forward, which can go with a tight, rounded front side.",
"moves": [
"Push-up",
"Overhead squat"
]
},
"obliques": {
"desc": "The obliques run diagonally along the sides of the waist. They turn the trunk, bend it sideways, and just as importantly resist twisting when one side of the body is loaded. They are a big part of keeping the ribs and pelvis stacked during everyday lifting and carrying.",
"feel": "Clients rarely name the obliques. They report side waist aches after yard work or moving boxes, or say they feel lopsided and unstable when carrying something heavy on one side.",
"look": "In the carry, watch whether the ribs and pelvis stay facing forward or the whole trunk tips and rotates toward the load. In split stance, look for the pelvis staying level instead of hiking on one side.",
"moves": [
"Carry / grip hold",
"Split stance"
]
},
"abs": {
"desc": "The rectus abdominis is the long muscle down the front of the belly. It bends the trunk forward and, more usefully in training, helps hold the ribs and pelvis in a strong stacked position while the arms and legs move. It is one part of the whole trunk team, not a spot to isolate.",
"feel": "Clients often say their lower back does all the work in core exercises, or that they cannot feel their abs at all. Some notice their ribs flare and their back arches whenever they press weight overhead.",
"look": "In the overhead squat and the push-up, watch whether the trunk position changes as the effort rises: ribs flaring, back arching, or the pelvis tipping forward. In the push-up, a sagging middle is the clearest sign the trunk team is not holding.",
"moves": [
"Overhead squat",
"Push-up"
]
},
"biceps": {
"desc": "The biceps brachii crosses the front of the upper arm. It bends the elbow and turns the forearm palm-up, so it shows up in every pull, curl and carry where the elbow stays bent. It also helps steady the front of the shoulder.",
"feel": "Clients mention aching in the front of the upper arm after moving house or carrying kids, and sometimes a tender spot near the front of the shoulder. Grip and bent-arm holds often tire faster than they expect.",
"look": "In the carry, watch the elbow position: it should stay soft and consistent, not slowly straightening or creeping up. Note whether one arm gives up its position well before the other.",
"moves": [
"Carry / grip hold"
]
},
"triceps": {
"desc": "The triceps brachii fills the back of the upper arm and is the only muscle that straightens the elbow. It does the finishing work in every press, from a push-up to getting up out of a chair using the arms. It has three heads that join at the back of the elbow.",
"feel": "Clients often feel the back of the arm shake near the top of a push-up, or find the last part of pressing the hardest part. Desk workers sometimes report a dull ache at the back of the elbow after long keyboard days.",
"look": "In the push-up, look for an even elbow bend on the way down and a full, controlled straighten at the top. One arm lagging or elbows flaring wide are the common tells.",
"moves": [
"Push-up"
]
},
"anterior-deltoid": {
"desc": "The front deltoid caps the front of the shoulder and lifts the arm forward and overhead. It works with the chest on presses and takes a large share of the work whenever the arms reach up. It is small compared with the chest, so it tires quickly under load.",
"feel": "Clients point to the front of the shoulder when they describe a pinch reaching overhead or a weak, tired feeling during pressing. Reaching to a high shelf is a common everyday example they give.",
"look": "In the overhead squat, watch whether the arms reach fully overhead in line with the ears, or stop short and drift forward. In the push-up, note any shrugging toward the ears as the set gets harder.",
"moves": [
"Overhead squat",
"Push-up"
]
},
"posterior-deltoid": {
"desc": "The rear deltoid caps the back of the shoulder and pulls the arm backward and out to the side. It balances the much stronger front of the shoulder and chest, and it is a key part of rowing patterns and healthy shoulder posture. It is often undertrained compared with the front side.",
"feel": "Clients rarely feel this muscle directly. They describe rounded shoulders, a back that feels switched off during rows, and pulling exercises that feel like all arms.",
"look": "In the overhead squat, arms that cannot settle back in line with the ears can go with a front-dominant shoulder. During any pulling demo, watch whether the shoulder blade moves with the arm or the arm does all the work alone.",
"moves": [
"Overhead squat"
]
},
"latissimus-dorsi": {
"desc": "The upper back group, including the rhomboids and the middle back muscles between the shoulder blades, draws the blades together and supports an upright trunk. It is the counterweight to the chest: when it is strong and active, the shoulders sit back and the chest opens. It also steadies the trunk in carries and hinges.",
"feel": "Clients report an ache between the shoulder blades, a feeling of being permanently rounded forward, and a back that tires quickly when they try to sit or stand tall.",
"look": "In the overhead squat, look for a trunk that stays tall rather than folding forward early. In the hinge, watch whether the upper back holds its position or rounds as the weight moves away.",
"moves": [
"Overhead squat",
"Hip hinge"
]
},
"erector-spinae": {
"desc": "The lower back muscles run alongside the spine and work to hold the trunk position against load rather than to create big movement. In a hinge they keep the back steady while the hips do the moving. Their endurance matters more than their peak strength for most clients.",
"feel": "Clients say the lower back feels tired or tight after standing, cooking or yard work, and that it takes over during exercises meant for the legs. A back that fatigues fast in a hinge is a very common report.",
"look": "In the hip hinge, watch whether the back position stays the same from start to finish or slowly rounds as the client tires. Record what the client reports feeling: hips and hamstrings working is the goal pattern; all lower back is worth noting.",
"moves": [
"Hip hinge",
"Carry / grip hold"
]
},
"gluteus-maximus": {
"desc": "The gluteals are the large muscles of the buttock, with the gluteus maximus the main engine for standing up, climbing and hinging. They extend the hip, which is the most powerful movement most clients train. When they work well, the lower back and hamstrings share far less of the load.",
"feel": "Clients often say they cannot feel their glutes working at all, that their back or hamstrings do everything in leg exercises, and that sitting most of the day has left them feeling switched off.",
"look": "In the hip hinge, watch for the hips driving the movement and the client reporting the work in the glutes and hamstrings. In split stance, the standing-leg glute is what keeps the pelvis level; a drop or shift points back here.",
"moves": [
"Hip hinge",
"Split stance"
]
},
"gluteus-medius": {
"desc": "The hip abductors sit on the outer hip and pelvis. They lift the leg out to the side and hold the pelvis steady over the standing leg during walking, stairs and single-leg work. When they are doing their job, the whole chain below them tracks straighter.",
"feel": "Clients report feeling unsteady on one leg, a pelvis that feels like it swings when they walk, and tiredness or aching around the outer hip and pelvis on longer walks.",
"look": "In split stance and the carry, look for a level pelvis and a knee that tracks over the toes. A hip that hikes, drops or shoves sideways is the pattern to record, along with which side shows it.",
"moves": [
"Split stance",
"Carry / grip hold"
]
},
"soleus": {
"desc": "The soleus is the deeper calf muscle on this side, working under the surface calf muscle. It is the endurance calf: it holds the shin steady over the foot in standing, walking and bent-knee positions. Because it crosses only the ankle, it is best tested with the knee bent, which is the position the knee-to-wall check uses.",
"feel": "Clients feel this one as deep lower-leg tightness and morning stiffness in the ankle. It often shows up as one ankle clearly stiffer than the other, which the client may never have noticed.",
"look": "In knee-to-wall, compare this side's number with the other side and note any gap of more than about 2 cm. In the overhead squat, watch whether this heel is the first to lift.",
"moves": [
"Knee-to-wall",
"Overhead squat"
]
},
"adductors": {
"desc": "The adductors run down the inner thigh and pull the legs toward the midline. They also help steady the pelvis and control the leg during single-leg work, working as partners to the outer hip. They are easy to overlook because they are hidden, but they show up in every stance change.",
"feel": "Clients notice the inner thigh most after lunges, wide-stance work or sports with side-to-side movement, often as next-day soreness. Some report a groin-area tightness when they first try deeper squats.",
"look": "In split stance, watch whether the pelvis stays centred or shifts hard toward one side. In the overhead squat, knees that pinch inward can involve the balance between the inner and outer thigh; record the pattern, not a verdict.",
"moves": [
"Split stance",
"Overhead squat"
]
},
"rectus-femoris": {
"desc": "The quadriceps are the four muscles down the front of the thigh that straighten the knee and help flex the hip. They handle stairs, standing up from chairs, squatting and the lowering phase of every step. They are among the strongest muscles in the body and usually respond quickly to training.",
"feel": "Clients feel the front of the thigh burn on stairs and hills, and often say their knees take the strain when they get up from low seats. After time away from training, the quads are usually the first place clients feel shaky.",
"look": "In the overhead squat, watch whether the knees track out over the toes and whether the client can reach depth without the heels lifting. In split stance, note whether the front knee stays steady or wobbles and dives in.",
"moves": [
"Overhead squat",
"Split stance"
]
},
"gastrocnemius": {
"desc": "The gastrocnemius is the two-headed calf muscle that gives the calf its shape, crossing both the knee and the ankle. It points the foot, helps bend the knee, and provides push-off power in walking, running, and climbing.",
"feel": "Clients often report calf tightness, cramps at night, or soreness after hills, stairs, or a return to running.",
"look": "In knee-to-wall, watch how far the knee travels with the heel down; in split stance, watch heel lift timing at the back foot.",
"moves": [
"Knee-to-wall",
"Split stance"
]
},
"biceps-femoris": {
"desc": "The biceps femoris is the outer hamstring, running down the back of the thigh to just below the outer knee. It bends the knee and helps extend the hip, and it is heavily involved in walking, running, and hinging.",
"feel": "Clients often report pulling or cramping high on the outer back thigh during hinges or faster running, especially when cold or fatigued.",
"look": "In a hip hinge, watch for a controlled lower with the load shared across the back of the thigh rather than dumped into the low back.",
"moves": [
"Hip hinge",
"Split stance"
]
},
"upper-trapezius": {
"desc": "The upper trapezius runs from the base of the skull and neck out to the collarbone and shoulder point. It lifts the shoulder blade, helps hold the head up, and is the muscle most people mean by tense shoulders. It often does extra work when the rest of the shoulder system is not sharing the load.",
"feel": "Clients commonly report tension across the top of the shoulders and neck, especially after desk work, driving, or stressful days.",
"look": "In the overhead squat, watch for the shoulders creeping up toward the ears as the arms rise.",
"moves": [
"Overhead squat",
"Carry / grip hold"
]
},
"sternocleidomastoid": {
"desc": "The sternocleidomastoid runs diagonally from behind the ear down to the breastbone and collarbone. Working one side turns the head the other way; both sides together help bend the neck and lift the head. It is the most visible muscle in the neck and a quick read on how hard the neck is working.",
"feel": "Clients often report neck tightness after desk work or driving, and headaches that start at the base of the skull. Many notice this muscle standing out when they strain to sit up or lift.",
"look": "In a hip hinge or carry, watch whether the head stays in line with the trunk or pokes forward, and whether the neck muscles stand out at low effort.",
"moves": [
"Hip hinge",
"Carry / grip hold"
]
},
"scalenes": {
"desc": "The scalenes are a small group on the side of the neck, running from the neck bones to the first two ribs. They side-bend the neck, help turn it, and lift the upper ribs when breathing is hard. They work quietly in the background of most upper-body effort.",
"feel": "Clients may describe a deep ache at the side of the neck or tingling that travels toward the arm when the neck is loaded or held in one position for a long time. Record the words they use and where they point.",
"look": "During any check, watch for the neck staying tense at rest and breathing that sits high in the chest instead of settling lower.",
"moves": [
"Overhead squat",
"Carry / grip hold"
]
},
"masseter": {
"desc": "The masseter is the thick muscle at the angle of the jaw, the main closer of the teeth. It is one of the strongest muscles for its size and does far more than chew: many people clench it under any hard effort, which makes it a useful whole-body tension tell during a consultation.",
"feel": "Clients often report jaw ache, morning jaw tiredness, or headaches at the temples when they clench or grind. Ask about it when a client mentions facial or head tension.",
"look": "During hard reps in any check, watch for jaw clenching and ask the client to relax the jaw; note whether overall effort looks easier once they do.",
"moves": [
"Push-up",
"Overhead squat"
]
},
"temporalis": {
"desc": "The temporalis is a broad fan-shaped muscle on the side of the skull above the ear. It closes the jaw and pulls it slightly back, working with the masseter. Like the masseter, it often joins in when a client braces hard everywhere.",
"feel": "Clients may point to the temple for headaches or report tenderness there when chewing tough food. Note it alongside any jaw clenching you see.",
"look": "During hard efforts, watch for visible temple tension together with a clenched jaw as a general bracing sign.",
"moves": [
"Push-up",
"Overhead squat"
]
},
"deep-neck-flexors": {
"desc": "The deep neck flexors are small muscles on the front of the neck bones, behind the windpipe. They steady the head, help hold a gentle chin tuck, and balance the stronger muscles at the back of the neck. They matter for head position in almost every standing check.",
"feel": "Clients often describe a heavy head feeling, or aches at the front of the neck after long screen time. Many cannot hold a chin tuck without the big surface muscles taking over.",
"look": "In a hinge or push-up, watch whether the head pokes forward of the trunk or stays stacked over the shoulders.",
"moves": [
"Hip hinge",
"Push-up"
]
},
"splenius": {
"desc": "The splenius muscles lie across the back of the neck under the trapezius. They extend the neck, and working one side helps turn the head to that side. They are part of the chain that holds the head up against gravity all day.",
"feel": "Clients often report stiffness high in the back of the neck, especially after looking down for long periods or sleeping in an awkward position.",
"look": "In a hip hinge, watch whether the head tips back hard or follows the line of the trunk.",
"moves": [
"Hip hinge"
]
},
"pectoralis-minor": {
"desc": "The pectoralis minor is a small triangular muscle under the pectoralis major, running from the upper ribs to the front of the shoulder blade. It pulls the shoulder blade forward, down and into a forward tilt. When it is short or overactive, the shoulder sits rolled forward at rest.",
"feel": "Clients often describe a rounded-shoulder posture they cannot seem to hold out of, or a dull ache deep at the front of the shoulder after desk work.",
"look": "In a push-up, watch for the shoulder rolling forward at the top; in the overhead squat, watch whether the arms drift forward as they rise.",
"moves": [
"Push-up",
"Overhead squat"
]
},
"serratus-anterior": {
"desc": "The serratus anterior forms finger-like slips along the side of the ribs and attaches to the inner edge of the shoulder blade. It holds the blade flat against the ribs and rotates it upward as the arm rises, which makes it essential for smooth overhead movement and pressing.",
"feel": "Clients rarely name this muscle. They may say pressing feels unstable, or you may see the shoulder blade edge lift away from the ribs when they push against a wall.",
"look": "In a push-up, watch the shoulder blades: the inner edge should stay against the ribs rather than lifting off, especially as the client tires.",
"moves": [
"Push-up",
"Overhead squat"
]
},
"subscapularis": {
"desc": "The subscapularis fills the front surface of the shoulder blade, between the blade and the ribs, and crosses to the front of the upper arm bone. It is the front member of the rotator cuff: it rotates the arm inward and helps centre the ball of the shoulder joint in its socket.",
"feel": "Clients may describe a deep ache at the front of the shoulder or difficulty reaching up and behind, such as fastening a seatbelt across the body. Record what they report rather than testing it hard on the spot.",
"look": "In the overhead squat, watch for the arms drifting forward or the elbows bending as a way to finish the reach.",
"moves": [
"Overhead squat"
]
},
"supraspinatus": {
"desc": "The supraspinatus sits in the hollow above the spine of the shoulder blade and passes under the bony roof of the shoulder to the top of the arm bone. It starts the lift of the arm out to the side and holds the ball of the joint centred while bigger muscles do the lifting.",
"feel": "Clients often point to the top or outer shoulder for an ache when lifting the arm out to the side, or say the shoulder feels weak and tired quickly overhead.",
"look": "In the overhead squat, watch for a shrug, a side lean, or one arm lagging as the client works to get both arms overhead.",
"moves": [
"Overhead squat"
]
},
"infraspinatus": {
"desc": "The infraspinatus covers most of the back of the shoulder blade below its spine. It is a main outward rotator of the arm and, with the rest of the cuff, keeps the ball of the shoulder joint centred during pressing and carrying.",
"feel": "Clients may describe a deep ache at the back of the shoulder or an arm that tires quickly when holding things away from the body.",
"look": "In a push-up, watch for elbows flaring wide or one shoulder riding higher; in a carry, watch the shoulder staying centred as grip fades.",
"moves": [
"Push-up",
"Carry / grip hold"
]
},
"teres-minor": {
"desc": "The teres minor is a small muscle along the outer edge of the back of the shoulder blade. It works with the infraspinatus to rotate the arm outward and steady the shoulder joint, especially when the arm is away from the body.",
"feel": "Clients rarely isolate this one; they describe general back-of-shoulder tiredness during longer carries or pressing sets.",
"look": "In a carry, watch whether the shoulder stays centred or rolls forward and in as the hold gets hard.",
"moves": [
"Carry / grip hold",
"Push-up"
]
},
"teres-major": {
"desc": "The teres major runs from the lower outer edge of the shoulder blade to the front of the upper arm. It pulls the arm down from a raised position and rotates it inward, working alongside the latissimus dorsi in pulling patterns.",
"feel": "Clients may feel this area working during rows or when pulling themselves up, and describe soreness below the back of the armpit after pulling work.",
"look": "In a carry or hinge, watch for even shoulder height and position as the load is held or lifted.",
"moves": [
"Carry / grip hold",
"Hip hinge"
]
},
"rhomboids": {
"desc": "The rhomboids run diagonally between the spine and the inner edges of the shoulder blades, under the trapezius. They pull the blades together and help control their glide, which sets the base for almost every upper-body movement.",
"feel": "Clients often describe an ache between the shoulder blades after desk work, driving, or carrying, and say it eases when they squeeze the blades together.",
"look": "In a hinge or carry, watch whether the shoulder blades stay set or drift wide apart as the load rises.",
"moves": [
"Hip hinge",
"Carry / grip hold"
]
},
"levator-scapulae": {
"desc": "The levator scapulae runs from the upper neck bones down to the top inner corner of the shoulder blade. True to its name it lifts the blade, and it also helps turn the neck. It is a common site of the classic stiff-neck feeling at the top of the shoulder.",
"feel": "Clients often point exactly at the top inner shoulder for a stiff, achy spot after sleeping awkwardly or long drives.",
"look": "In a carry, watch for one shoulder hiking up higher than the other as the hold gets hard.",
"moves": [
"Carry / grip hold"
]
},
"middle-trapezius": {
"desc": "The middle trapezius runs horizontally from the upper back spine to the shoulder blade. It pulls the blades together toward the spine and helps hold an upright upper back against loads held in front of the body.",
"feel": "Clients may describe mid-back tiredness during carries or rows, or a posture that rounds forward more as the day goes on.",
"look": "In a hinge or carry, watch whether the shoulder blades stay gently set or spread wide apart under load.",
"moves": [
"Hip hinge",
"Carry / grip hold"
]
},
"lower-trapezius": {
"desc": "The lower trapezius runs upward and outward from the mid-back spine to the shoulder blade. It pulls the blade down and helps it rotate upward as the arm rises, balancing the lifting pull of the upper trapezius. It is a quiet key player in comfortable overhead movement.",
"feel": "Clients rarely name it. They may say overhead reaching feels like hard work at the shoulder, with the shoulder hiking instead of the arm gliding.",
"look": "In the overhead squat, watch whether the shoulder blades glide and the arms reach, or the shoulders simply shrug toward the ears.",
"moves": [
"Overhead squat"
]
},
"quadratus-lumborum": {
"desc": "The quadratus lumborum is a deep sheet on each side of the low back, from the lowest rib and lumbar spine to the top of the pelvis. It side-bends the trunk, helps extend the low back, and steadies the pelvis when standing on one leg or carrying on one side.",
"feel": "Clients often point deep into one side of the low back, above the pelvis, for an ache after standing, walking, or one-sided carrying.",
"look": "In a one-sided carry, watch whether the trunk leans toward or away from the load and whether the pelvis stays level.",
"moves": [
"Carry / grip hold",
"Split stance"
]
},
"diaphragm": {
"desc": "The diaphragm is the dome-shaped sheet separating the chest from the abdomen, and it is the main muscle of breathing. As it contracts it flattens and draws air in; the pressure it creates in the abdomen is also the base of a good brace for lifting and carrying.",
"feel": "Clients do not feel the diaphragm directly. They may report breathlessness out of proportion to effort, or an inability to breathe steadily while bracing.",
"look": "During loaded checks, watch whether the client can keep breathing while braced, or holds one long breath for the whole effort.",
"moves": [
"Carry / grip hold",
"Hip hinge"
]
},
"transverse-abdominis": {
"desc": "The transverse abdominis is the deepest abdominal layer, wrapping the waist horizontally like a corset. It does not bend the trunk; it manages pressure and stiffness around the spine and pelvis, working with the diaphragm and pelvic floor as a team.",
"feel": "Clients cannot point to it. They may describe feeling unsupported or wobbly through the middle during carries and single-leg work.",
"look": "In a carry, watch whether the waist stays controlled or the belly pushes out and the ribs flare as the load rises.",
"moves": [
"Carry / grip hold",
"Split stance"
]
},
"intercostals": {
"desc": "The intercostals are the small muscles between each pair of ribs. They lift and lower the rib cage during breathing and stiffen the chest wall so the trunk can transfer force. Their work shows up as breathing pattern more than as a single movement.",
"feel": "Clients may report stitch-like side aches during hard breathing, or rib-area soreness after heavy coughing. Note the report and where they point.",
"look": "During any check, watch the breathing pattern: chest rising, belly moving, or both, and whether the client breath-holds under effort.",
"moves": [
"Carry / grip hold",
"Overhead squat"
]
},
"pelvic-floor": {
"desc": "The pelvic floor is the sling of muscles across the base of the pelvis. It supports the organs above it and works with the diaphragm and deep abdominals to manage pressure when lifting, carrying, coughing, or bracing.",
"feel": "Clients may mention pressure or heaviness in the pelvis under load, or leaking with coughing or jumping. Note their words plainly; these reports shape exercise choice and referral, not on-the-spot testing.",
"look": "You cannot see this group directly. Watch bracing strategy and breath holding during loaded checks, and record anything the client reports.",
"moves": [
"Carry / grip hold",
"Hip hinge"
]
},
"forearm-flexors": {
"desc": "The forearm flexors fill the palm-side of the forearm. They curl the wrist and close the fingers, which makes them the engine of grip: holding a handle, a bag, or a weight all runs through this group.",
"feel": "Clients often report grip giving out before the bigger muscles do, or forearm pumps and aches during carrying and gardening.",
"look": "In a carry or grip hold, watch how long grip holds evenly and whether the wrist stays near neutral or curls under as they tire.",
"moves": [
"Carry / grip hold"
]
},
"forearm-extensors": {
"desc": "The forearm extensors fill the back of the forearm. They lift the back of the hand and open the fingers, and they steady the wrist against the pull of the flexors during gripping. Balanced work between the two sides of the forearm is what keeps the wrist in a strong position under load.",
"feel": "Clients may describe aches along the back or outer forearm and elbow after gripping, typing, or racquet sports.",
"look": "In a carry, watch whether the wrist drops into a curled position as the hold gets long.",
"moves": [
"Carry / grip hold"
]
},
"brachialis": {
"desc": "The brachialis lies under the biceps, crossing the front of the elbow. It is a pure elbow bender that works whatever the palm position, so it shares every curling and carrying task with the biceps.",
"feel": "Clients feel it as deep upper-arm work during carries and rows; they rarely separate it from the biceps in their reports.",
"look": "In a carry, watch the elbow angle staying consistent rather than slowly opening as grip tires.",
"moves": [
"Carry / grip hold"
]
},
"brachioradialis": {
"desc": "The brachioradialis is the prominent muscle along the thumb side of the upper forearm. It bends the elbow, working hardest with the thumb pointing up, and helps return the forearm to that neutral position from either rotation.",
"feel": "Clients often notice this muscle first in hammer-style carries or when holding shopping bags, describing a burn high on the forearm.",
"look": "In a neutral-grip carry, watch for even elbow angles and grip endurance on both sides.",
"moves": [
"Carry / grip hold"
]
},
"lateral-deltoid": {
"desc": "The lateral deltoid caps the outer shoulder and is the main lifter of the arm out to the side. It gives the shoulder its width and does the middle portion of any overhead reach, between the front and back deltoid.",
"feel": "Clients may say the outer shoulder tires quickly when holding the arms up, for example when swimming, painting, or holding a child.",
"look": "In the overhead squat, watch whether the arms travel out and up smoothly or the trunk leans to help them arrive.",
"moves": [
"Overhead squat"
]
},
"iliopsoas": {
"desc": "The iliopsoas is the psoas major and iliacus working together, running from the low back and inside of the pelvis to the top of the thigh bone. It is the strongest hip flexor: it lifts the thigh, and it also steadies the low back against the pelvis. Long sitting keeps it in a shortened position for hours at a time.",
"feel": "Clients often describe a deep pinch or tightness at the front crease of the hip, or low-back ache when standing tall after sitting. Many say stairs and getting out of a car feel stiff.",
"look": "In split stance, watch whether the trailing leg can extend behind without the low back arching hard or the pelvis tipping forward.",
"moves": [
"Split stance",
"Overhead squat"
]
},
"sartorius": {
"desc": "The sartorius is the longest muscle in the body, a strap running diagonally from the front point of the pelvis to the inner knee. It helps flex the hip, bend the knee, and turn the thigh outward, the combination used to sit cross-legged.",
"feel": "Clients rarely name it. They may report a pulling line down the front of the thigh during lunges or when stepping up.",
"look": "In split stance, watch the knee and foot pointing the same way and the thigh staying in line.",
"moves": [
"Split stance"
]
},
"tensor-fasciae-latae": {
"desc": "The tensor fasciae latae is a small muscle at the front outer hip that tensions the iliotibial band running down the outer thigh. It helps flex the hip, move the leg out to the side, and steady the pelvis and knee in single-leg positions.",
"feel": "Clients often point to the front outer hip for tightness, and runners may report outer knee irritation on longer efforts. Note where they point and when it shows up.",
"look": "In split stance, watch whether the knee dives inward or the pelvis shifts sideways off the standing leg.",
"moves": [
"Split stance",
"Knee-to-wall"
]
},
"gracilis": {
"desc": "The gracilis is a long thin strap down the inner thigh from the pelvis to the inner knee. It helps bring the thigh inward, flex the hip slightly, and bend the knee, working with the rest of the inner thigh group.",
"feel": "Clients may report inner thigh pulling during wide stances or side lunges, especially after time away from training.",
"look": "In a squat, watch the knees tracking in line with the feet rather than collapsing inward at the bottom.",
"moves": [
"Overhead squat",
"Split stance"
]
},
"vastus-medialis": {
"desc": "The vastus medialis forms the teardrop bulge on the inner front thigh just above the knee. It straightens the knee and is especially active in the last part of extension, and it helps guide the kneecap in its groove.",
"feel": "Clients often point just above the inner knee for aches after stairs, squats, or long sitting with bent knees.",
"look": "In a squat or split stance, watch the kneecap tracking over the second toe, especially near the top of the movement.",
"moves": [
"Overhead squat",
"Split stance"
]
},
"vastus-lateralis": {
"desc": "The vastus lateralis is the large muscle of the outer front thigh, the biggest of the quadriceps group. It straightens the knee and provides much of the power for standing up, climbing, and squatting.",
"feel": "Clients may describe outer thigh soreness after leg training or a feeling of the thigh being tired and heavy on stairs.",
"look": "In a squat, watch for even effort across both thighs and knees tracking in line with the feet.",
"moves": [
"Overhead squat",
"Split stance"
]
},
"vastus-intermedius": {
"desc": "The vastus intermedius lies deep in the front thigh, between the other quadriceps muscles and under the rectus femoris. It straightens the knee and shares the everyday work of standing, walking, and climbing with the rest of the group.",
"feel": "Clients cannot separate it from the rest of the front thigh; they report general front-thigh fatigue or soreness after leg work.",
"look": "In a squat, watch for smooth, even knee extension without one side lagging.",
"moves": [
"Overhead squat",
"Split stance"
]
},
"semitendinosus": {
"desc": "The semitendinosus is one of the inner hamstrings, a long cord-like muscle down the back inner thigh. It bends the knee and helps extend the hip, working with its partner semimembranosus on the inner side.",
"feel": "Clients may report pulling along the inner back thigh during hinges or stretching, distinct from the outer side.",
"look": "In a hip hinge, watch for even loading and note any report of pulling on the inner back thigh.",
"moves": [
"Hip hinge"
]
},
"semimembranosus": {
"desc": "The semimembranosus is the deeper, flatter inner hamstring, lying under the semitendinosus. It bends the knee and helps extend the hip, sharing the inner hamstring work in hinging and walking.",
"feel": "Clients cannot separate it from the other inner hamstring; reports are of deep inner back-thigh pulling or soreness.",
"look": "In a hip hinge, watch overall pattern and record any inner back-thigh reports with the client’s own words.",
"moves": [
"Hip hinge"
]
},
"tibialis-anterior": {
"desc": "The tibialis anterior runs along the front outer shin, beside the shin bone. It lifts the front of the foot, which clears the toes when walking, and it lowers the foot under control after heel strike.",
"feel": "Clients often report shin aches when walking fast or on hills, or a foot that slaps down or catches toes when tired.",
"look": "In knee-to-wall, watch the shin angle the client can reach; when walking, note any foot slap or toe catching.",
"moves": [
"Knee-to-wall",
"Split stance"
]
},
"tibialis-posterior": {
"desc": "The tibialis posterior lies deep in the back of the lower leg, behind the shin bone. Its tendon passes behind the inner ankle to support the arch of the foot, making it a key steadying muscle for standing and walking.",
"feel": "Clients may describe a deep ache along the inner ankle or an arch that feels tired and unsupported after long standing.",
"look": "In split stance and knee-to-wall, watch whether the arch holds its shape or the foot rolls inward under load.",
"moves": [
"Split stance",
"Knee-to-wall"
]
},
"fibularis-longus": {
"desc": "The fibularis longus runs down the outer lower leg, with its tendon crossing under the foot. It turns the foot outward, helps point it, and steadies the ankle and arch from the outer side, balancing the tibialis muscles on the inner side.",
"feel": "Clients may report outer lower-leg aches after uneven ground or a history of ankle rolls shaping how steady the ankle feels.",
"look": "In split stance, watch whether the ankle stays centred over the foot or rolls to the outer edge.",
"moves": [
"Split stance",
"Knee-to-wall"
]
},
"gluteus-minimus": {
"desc": "The gluteus minimus is the smallest and deepest of the gluteal group, lying under the gluteus medius on the outer pelvis. It helps move the leg out to the side, turn the thigh, and steady the pelvis in single-leg stance.",
"feel": "Clients cannot feel it separately; reports are of general outer hip tiredness during longer single-leg tasks.",
"look": "In split stance, watch pelvic level and knee tracking over the standing foot.",
"moves": [
"Split stance"
]
},
"deep-hip-rotators": {
"desc": "The deep hip rotators are a small group under the gluteals, including the piriformis, running from the sacrum and pelvis to the top of the thigh bone. They turn the thigh outward and help centre the ball of the hip in its socket during squats and single-leg work.",
"feel": "Clients may describe a deep ache in the buttock, sometimes with a sense of tightness when sitting for long periods or crossing the legs.",
"look": "In a squat, watch foot and knee direction staying consistent from top to bottom of the movement.",
"moves": [
"Overhead squat",
"Split stance"
]
},
"anconeus": {
"desc": "The anconeus is a small triangular muscle at the back of the elbow. It helps the triceps straighten the elbow and steadies the forearm bones during pushing and gripping.",
"feel": "Clients rarely notice it alone; they report general elbow-area tiredness during pressing work.",
"look": "In a push-up, watch for even, complete elbow extension on both sides.",
"moves": [
"Push-up"
]
},
"popliteus": {
"desc": "The popliteus is a small muscle across the back of the knee. It unlocks the knee from a fully straight position to start bending, and helps steady the knee during walking and squatting.",
"feel": "Clients may describe a deep ache behind the knee after long standing or downhill walking.",
"look": "In a squat, watch the first part of the knee bend starting smoothly and evenly on both sides.",
"moves": [
"Overhead squat",
"Split stance"
]
},
"hand-intrinsics": {
"desc": "The intrinsic muscles of the hand live entirely within the hand itself, between and around the hand bones. They shape the palm, spread and close the fingers, and provide the fine control and endurance behind a strong grip.",
"feel": "Clients may report hand cramps or grip that fades during long carries, tool use, or gardening, sometimes in one hand more than the other.",
"look": "In a carry or grip hold, watch whether grip fades evenly or one hand gives out well before the other.",
"moves": [
"Carry / grip hold"
]
},
"foot-intrinsics": {
"desc": "The intrinsic muscles of the foot lie in the sole, between the foot bones. They shape and stiffen the arch, steady the toes, and help the foot act as a firm base for standing, walking, and single-leg balance.",
"feel": "Clients may describe tired, achy arches after long standing, or toes that claw and cramp during balance work.",
"look": "In split stance, watch whether the toes stay long and the arch holds, or the toes grip and claw at the floor.",
"moves": [
"Split stance",
"Knee-to-wall"
]
}
},
"bones": {
"clavicle": {
"desc": "The clavicle, or collarbone, is the strut that connects the shoulder blade to the breastbone. It is the only bony link between the arm and the rest of the skeleton, so every press and pull passes force through it. Its line across the top of the chest is a handy visual landmark for shoulder position.",
"feel": "Clients sometimes point along the collarbone when they describe shoulder awkwardness, and many have an old collarbone break in their history from falls or sport. Ask and record what they report.",
"look": "In the overhead squat, watch the line of the collarbones: level and open suggests the shoulders are sitting well; one side hiked up or rolled forward is the pattern to note.",
"moves": [
"Overhead squat",
"Push-up"
]
},
"scapula": {
"desc": "The scapula, or shoulder blade, is the flat triangular bone that glides over the back of the ribs. The arm bone connects to it, so every arm movement starts with how the blade is positioned and controlled. Good blade control is the base that pressing and overhead work are built on.",
"feel": "Clients describe winging or crunching sensations they cannot see, knots under the blade, and shoulders that feel unstable or clunky when they first press. Most have never thought about the blade at all until it is explained.",
"look": "In the push-up, watch the blades: they should glide, spreading at the bottom and coming together at the top, without one winging out. In the overhead squat, blades that shrug hard toward the ears stand out clearly.",
"moves": [
"Push-up",
"Overhead squat"
]
},
"ribs": {
"desc": "The ribs form the cage that protects the heart and lungs and gives the trunk muscles their anchor. The trunk muscles attach all around the cage, so rib position and pelvis position work as a pair: stacked, the trunk is strong; flared or twisted, force leaks. Breathing mechanics live here too.",
"feel": "Clients report side stitches in early cardio work, a feeling of not getting a full breath when bracing, and ribs that flare visibly when they reach overhead, which they often notice first in photos.",
"look": "In the overhead squat, watch for the ribs flaring as the arms go up. In the carry, the ribs should stay stacked over the pelvis rather than leaning away from the load.",
"moves": [
"Overhead squat",
"Carry / grip hold"
]
},
"humerus": {
"desc": "The humerus is the long bone of the upper arm, running from the shoulder to the elbow. It is the lever every pressing and pulling exercise loads, and its angle at the shoulder is easy to read from across the room. Its position tells you how the shoulder is sharing work with the chest and back.",
"feel": "Clients describe the upper arm area in terms of pressing weakness or shoulder pinch rather than the bone itself. An old upper-arm or shoulder injury in their history is worth recording in their words.",
"look": "In the push-up, read the upper arm angle: roughly 45 degrees from the trunk suits most people; arms pinned to the sides or flared to 90 degrees both change where the work lands.",
"moves": [
"Push-up"
]
},
"femur": {
"desc": "The femur is the thigh bone, the longest and strongest bone in the body. It runs from the hip to the knee, and its angle decides how the knee tracks in squats and lunges. Because it is a long lever, small changes at the hip show up as big movements at the knee.",
"feel": "Clients do not feel the femur itself; they describe the thigh muscles around it and how their knees behave. Leg-length or hip-shape comments from clients belong in their own words in the notes.",
"look": "Follow the line of the thigh in the overhead squat and split stance: the knee should travel in the same direction the toes point. A thigh that rolls inward is the pattern that drives knees caving in.",
"moves": [
"Overhead squat",
"Split stance"
]
},
"patella": {
"desc": "The patella, or kneecap, is a small bone embedded in the quadriceps tendon at the front of the knee. It acts like a pulley, improving the leverage of the thigh muscles as they straighten the knee. It glides in a groove on the thigh bone, so how the whole leg lines up affects how it tracks.",
"feel": "Front-of-knee aching on stairs, squats and after long sitting is one of the most common things clients report in a first consultation. Record what they say and which movements bring it on; the screen observes, it does not label causes.",
"look": "In the overhead squat and split stance, watch the kneecap travel in line with the toes. Note any check the client stops because of front-of-knee pain, in the pain notes.",
"moves": [
"Overhead squat",
"Split stance"
]
},
"frontal": {
"desc": "The skull is the bony case that protects the brain and gives the face and jaw their structure. It does not move as a joint, but its position on top of the spine is the reference for head and neck posture in every check. Where the skull sits, the neck muscles below it have to manage.",
"feel": "Clients connect this area with tension headaches after long screen days and a sense of the head sitting heavy or forward. Those reports belong in the client's own words in the notes.",
"look": "Across the checks, watch head position: level, eyes forward, not jutting ahead of the shoulders. It is background information for coaching, never a finding on its own.",
"moves": [
"Overhead squat"
]
},
"mandible": {
"desc": "The jaw bone is the moving part of the face, hung from the skull at the jaw joints just in front of the ears. It is worked by the chewing muscles and clenches under effort and stress, often without the client noticing. Jaw tension tends to travel with neck and shoulder tension.",
"feel": "Clients report clenching during hard efforts, an aching jaw after stressful days, and sometimes clicking when chewing. Many only notice the habit when it is pointed out during a session.",
"look": "During harder efforts in the checks, watch for a clenched jaw and held breath together; a relaxed jaw and steady breathing are simple, effective coaching cues.",
"moves": [
"Carry / grip hold",
"Push-up"
]
},
"radius": {
"desc": "The radius is the forearm bone on the thumb side. Unusually, it does most of the rotating: it swings around the ulna to turn the palm up or down, and it carries most of the load between hand and elbow at the wrist.",
"feel": "Clients may report thumb-side wrist or forearm aches after gripping, carrying, or racket sports.",
"look": "In a carry, watch grip choice and whether the wrist stays strong and near neutral as the hold lengthens.",
"moves": [
"Carry / grip hold"
]
},
"carpals": {
"desc": "The hand's many small bones form the grip: the fingers wrap, the thumb locks, and the palm takes the pressure of bars, handles and bags. Grip is the first link in every lift, and it is trainable like anything else. Hand comfort also decides which handles and setups a client will actually use.",
"feel": "Clients report grip slipping on smooth handles, hands tiring before anything else, and sore palms when they are new to carrying work. Arthritis-type stiffness in the fingers is commonly mentioned by older clients; record it in their words.",
"look": "In the carry, watch the fingers: a full wrap that slowly opens is a grip-endurance note. Note which hand fades first and at roughly what time.",
"moves": [
"Carry / grip hold"
]
},
"ilium": {
"desc": "The pelvis is the bowl of bone that links the spine to the legs. It transfers every step, squat and carry between the trunk and the lower body, and its tilt is one of the most coachable positions in the gym. The hip muscles all anchor here, which is why pelvic control shows up in almost every check.",
"feel": "Clients talk about one hip feeling higher, a pelvis that feels twisted in photos, and lower-back tiredness that goes with standing all day. Most have never been shown what their pelvis does in a squat.",
"look": "In split stance and the overhead squat, watch for a level pelvis that stays centred. A drop, hike or rotation is the pattern to record, with the side named.",
"moves": [
"Split stance",
"Overhead squat",
"Carry / grip hold"
]
},
"tibia": {
"desc": "The tibia and fibula are the two shin bones between knee and ankle. The tibia carries the load; the fibula is the slender partner that helps anchor the ankle. How far the tibia can travel forward over the foot is the range the knee-to-wall check puts a number on.",
"feel": "Clients describe shin tightness, old ankle sprains that never felt fully back, and one ankle that has always been stiffer. Runners sometimes report shin ache when mileage climbs; record reports, do not label them.",
"look": "Knee-to-wall gives the number for each side. In the overhead squat, limited forward shin travel shows up as heels lifting or the trunk tipping forward to compensate.",
"moves": [
"Knee-to-wall",
"Overhead squat"
]
},
"tarsals": {
"desc": "The foot's 26 bones form arches that absorb load and a base that every standing check balances on. Pressure through the heel, big toe and little toe, the tripod, is the foundation of squat and stance quality. Foot behaviour often explains patterns that appear at the knee and hip.",
"feel": "Clients report tired, aching feet, arches that feel flat by the end of the day, and shoes wearing unevenly. Many have a long history of ankle sprains on one side, which is valuable context for balance work.",
"look": "In the overhead squat and split stance, watch the whole foot: heel down, arch active, toes gripping rather than clawing. A foot that rolls hard inward or a heel that lifts early is worth recording with the side.",
"moves": [
"Overhead squat",
"Split stance",
"Knee-to-wall"
]
},
"thoracic-vertebrae": {
"desc": "The spine is the stacked column of vertebrae that carries the trunk and head and protects the spinal cord. Its natural curves share load, and the muscles around it mostly work to hold position while the hips and shoulders move. In the gym, a steady spine position under load is the goal, not a rigid one.",
"feel": "Clients describe back stiffness in the morning, tiredness across the lower back after standing, and a long history of on-and-off back aches for many. Their exact words about their back are some of the most important notes in the consultation.",
"look": "In the hip hinge, watch the back hold one steady position while the hips move. In the overhead squat, note whether the trunk folds early or the lower back arches hard at the bottom.",
"moves": [
"Hip hinge",
"Overhead squat"
]
},
"parietal": {
"desc": "The two parietal bones form the top and upper sides of the skull, meeting at the crown. Together with the frontal and occipital bones they make the protective case for the brain.",
"feel": "Clients do not report parietal problems in a fitness setting; this entry exists so the skull reads as named bones rather than one block.",
"look": "No movement check reads this bone directly. It completes the skull map alongside the frontal and occipital bones.",
"moves": [
"Overhead squat"
]
},
"temporal": {
"desc": "The temporal bones form the lower sides of the skull around the ears and hold the ear canal and the socket side of the jaw joint. The jaw joint sits just in front of the ear, which is why jaw issues are often felt as ear-area aches.",
"feel": "Clients may describe aches around the ear or temple and assume an ear problem; note the report and where they point.",
"look": "Watch for jaw clenching under effort; the working joint is covered in the Joints layer as the TMJ.",
"moves": [
"Push-up",
"Overhead squat"
]
},
"occipital": {
"desc": "The occipital bone forms the back and base of the skull. It carries the opening where the spinal cord passes and the two rounded surfaces that rest on the first neck vertebra, making it the skull’s foundation on the spine.",
"feel": "Clients often point to the base of the skull for tension headaches and neck stiffness after desk work.",
"look": "In a hip hinge, watch the head following the trunk rather than tipping back from this base.",
"moves": [
"Hip hinge"
]
},
"maxilla": {
"desc": "The maxilla is the fused upper jaw bone. It holds the upper teeth, forms the floor of the eye sockets and the sides of the nose, and does not move; all jaw movement comes from the mandible below it.",
"feel": "Clients do not usually report maxilla issues in training. It completes the facial skeleton next to the cheekbones and jaw.",
"look": "No check reads this bone directly; it is part of naming the face bones properly rather than one skull block.",
"moves": [
"Overhead squat"
]
},
"zygomatic": {
"desc": "The zygomatic bones are the cheekbones, one on each side, bridging the face to the side of the skull. They form the prominence of the cheek and part of the eye socket, and the masseter passes just beneath the arch they form.",
"feel": "Clients know this bone from facial contact or falls rather than training; note any recent facial knocks in the history.",
"look": "No movement check reads this bone directly. It anchors the map where the jaw muscles work.",
"moves": [
"Push-up"
]
},
"hyoid": {
"desc": "The hyoid is a small U-shaped bone in the front of the neck, unique in the body for not jointing with any other bone. It anchors the tongue and the muscles of swallowing and speech, suspended entirely by muscles and ligaments.",
"feel": "Clients will not report hyoid issues in a consultation. It is included so the neck skeleton is complete.",
"look": "No check reads this bone. It sits within the neck region covered by the neck muscle entries.",
"moves": [
"Hip hinge"
]
},
"sternum": {
"desc": "The sternum is the flat breastbone down the centre of the chest. The collarbones meet its top and the upper ribs join it through cartilage, so it is the front anchor of the whole rib cage and shoulder frame.",
"feel": "Clients may point here for chest-wall aches after coughing or new pressing work; record the words and location plainly.",
"look": "In a push-up, watch the chest lowering evenly between the shoulders rather than dipping to one side.",
"moves": [
"Push-up"
]
},
"ulna": {
"desc": "The ulna is the forearm bone on the little-finger side. Its hooked top end forms the main hinge of the elbow and the point you lean on, while its smaller lower end sits back from the wrist. It gives the forearm its stable post while the radius rotates around it.",
"feel": "Clients know its top end as the elbow point; reports usually concern the elbow or forearm rather than this bone by name.",
"look": "In a push-up, watch even elbow bending and straightening on both sides.",
"moves": [
"Push-up",
"Carry / grip hold"
]
},
"metacarpals": {
"desc": "The five metacarpals form the palm, one behind each finger. They shape the two arches of the hand that let it cup around a handle, and they pass grip force from the fingers into the wrist.",
"feel": "Clients may report palm aches after new gripping work or a hand that tires quickly in carries.",
"look": "In a carry or grip hold, watch the whole hand wrapping the handle rather than fingertips only.",
"moves": [
"Carry / grip hold"
]
},
"hand-phalanges": {
"desc": "The phalanges are the fourteen finger and thumb bones: three per finger, two in the thumb. Their chain of small joints gives the hand both its strong grip and its fine control.",
"feel": "Clients may report stiff or sore fingers, especially first thing in the morning or after heavy gripping days.",
"look": "In a grip hold, watch whether all fingers close fully and share the work evenly.",
"moves": [
"Carry / grip hold"
]
},
"cervical-vertebrae": {
"desc": "The seven cervical vertebrae are the small neck bones stacked between the skull and the upper back. They carry the head, protect the spinal cord, and together allow nodding, turning, and side-bending of the head.",
"feel": "Clients often report neck stiffness or aches after sleep, screens, or driving; the pattern of when it appears is useful history.",
"look": "In a hinge or carry, watch head position: stacked over the trunk rather than poked forward or tipped back.",
"moves": [
"Hip hinge",
"Carry / grip hold"
]
},
"lumbar-vertebrae": {
"desc": "The five lumbar vertebrae are the large low-back bones, built thick because they carry the whole trunk. The discs and small joints between them allow the bending and turning of the low back while the surrounding muscles control it.",
"feel": "Low-back aches are among the most common reports in any consultation. Note the client’s words, where they point, and what movements feature in the story.",
"look": "In a hip hinge, watch the low back holding a steady position while the movement comes from the hips.",
"moves": [
"Hip hinge",
"Carry / grip hold"
]
},
"sacrum": {
"desc": "The sacrum is the triangular bone formed by five fused vertebrae at the base of the spine. It wedges between the two halves of the pelvis and passes the load of the whole trunk down into the hips and legs.",
"feel": "Clients may point to the dimples at the back of the pelvis for deep aches after standing or one-sided loading.",
"look": "In split stance and carries, watch overall pelvic control: level, centred, and quiet under load.",
"moves": [
"Split stance",
"Carry / grip hold"
]
},
"coccyx": {
"desc": "The coccyx, or tailbone, is the small final segment of the spine, made of three to five tiny fused bones below the sacrum. It is an attachment point for pelvic floor muscles and ligaments rather than a load-bearing bone.",
"feel": "Clients occasionally report tailbone soreness after falls or long sitting on hard surfaces.",
"look": "No check reads this bone directly; it completes the spine map below the sacrum.",
"moves": [
"Split stance"
]
},
"ischium": {
"desc": "The ischium is the lower, back part of each half of the pelvis: the sitting bone you feel against a hard chair. The hamstrings attach to its lowest point, which is why hinge and sprint stories often point high on the back of the thigh near it.",
"feel": "Clients may report deep buttock aches after sitting, or pulling high on the back of the thigh in hinges.",
"look": "In a hip hinge, watch for a controlled lower and note any high back-thigh reports with their location.",
"moves": [
"Hip hinge"
]
},
"pubis": {
"desc": "The pubis is the front part of each half of the pelvis. The two sides meet at the pubic symphysis in the midline, and the inner thigh muscles and lower abdominals attach around it, making it a busy crossroads of trunk and leg forces.",
"feel": "Clients may report front-of-pelvis or groin aches with change of direction, kicking, or wide stances. Record the words and the movements involved.",
"look": "In split stance, watch pelvic control and note any front-of-pelvis reports plainly.",
"moves": [
"Split stance",
"Overhead squat"
]
},
"fibula": {
"desc": "The fibula is the thin bone down the outer lower leg. It carries little of the body’s weight, but its lower end forms the outer ankle bump and it anchors several muscles and the ankle ligaments, so it matters for ankle steadiness.",
"feel": "Clients know its lower end after ankle rolls; reports usually concern the ankle rather than this bone by name.",
"look": "In split stance, watch the ankle staying centred over the foot rather than rolling outward.",
"moves": [
"Split stance",
"Knee-to-wall"
]
},
"metatarsals": {
"desc": "The five metatarsals are the long bones of the midfoot, one behind each toe. They carry load forward from the heel through the arch to the toes in every step and form the span of the foot’s main arch.",
"feel": "Clients may report forefoot aches after long walks, new running volume, or long standing in hard shoes.",
"look": "In split stance, watch weight spread through the whole foot rather than sitting only on the heel or the toes.",
"moves": [
"Split stance",
"Knee-to-wall"
]
},
"foot-phalanges": {
"desc": "The toe phalanges are the fourteen small bones of the toes, three per toe and two in the big toe. They give the toes their grip and fine adjustments, and the big toe’s joints are central to push-off in walking.",
"feel": "Clients may report stiff big toes, toe cramps, or toes that claw during balance work.",
"look": "In split stance, watch the toes staying long on the floor, and the back foot bending at the toes as weight shifts.",
"moves": [
"Split stance",
"Knee-to-wall"
]
}
},
"joints": {
"shoulder": {
"desc": "The shoulder is a ball-and-socket joint built for range over stability: a large ball on a shallow socket, held in place mainly by muscles. That design is why shoulders can reach almost anywhere, and why their control depends so much on the muscles around the blade and cuff. It is the most mobile joint in the body.",
"feel": "Clients report pinching when reaching overhead, clicking they can hear, and one shoulder that has always felt less reliable, often with an old sport or fall in its history. Record their words and which movements bother it.",
"look": "The overhead squat is the screen: arms reaching fully overhead, in line with the ears, without the ribs flaring or the back arching to borrow range. Note any side that stops short.",
"moves": [
"Overhead squat",
"Push-up"
]
},
"elbow": {
"desc": "The elbow is a hinge joint between the upper arm and the forearm bones, with a small rotation component from the forearm. It bends and straightens under every press and pull, and it locks out at the top of a push-up. Its range is simple to see and compare between sides.",
"feel": "Clients mention elbows that ache after carrying, stiffness after old injuries, and sometimes a side that does not fully straighten. Golf and tennis histories often come up here in the client's own story.",
"look": "In the push-up, watch for a full, controlled straighten at the top on both sides and an even bend on the way down. One elbow lagging or bending less is the pattern to record.",
"moves": [
"Push-up",
"Carry / grip hold"
]
},
"wrist": {
"desc": "The wrist is a set of small joints between the forearm and the hand that position the hand for grip and take load in any hands-on-floor exercise. Its range decides whether a floor push-up is comfortable or whether an elevated setup is the right starting point. That is a practical coaching choice, not a pass or fail.",
"feel": "Clients commonly say floor push-ups hurt their wrists, or that one wrist never bent back well after an old sprain or fall. That single report changes the setup you choose, so it is worth asking about directly.",
"look": "In the push-up, if the floor position is a problem, note it and use the elevated version; the check still reads pressing and trunk control. In the carry, the wrist should stay straight and quiet as grip fades.",
"moves": [
"Push-up",
"Carry / grip hold"
]
},
"hip": {
"desc": "The hip is the deep ball-and-socket joint where the thigh bone meets the pelvis. It is built for both range and power: it flexes, extends and rotates while carrying the body's weight. Hip range and control decide how a squat, hinge and lunge can be set up for each client.",
"feel": "Clients report stiffness sitting cross-legged, one hip that feels tighter in a squat, and pinching at the front of the hip in deep positions for some. Most simply say their hips feel locked up after years of sitting.",
"look": "In the overhead squat, watch depth and whether both hips travel evenly. In split stance, a pelvis that cannot stay square often starts with hip range or control on one side.",
"moves": [
"Overhead squat",
"Hip hinge",
"Split stance"
]
},
"knee": {
"desc": "The knee is a modified hinge between the thigh and shin, with the kneecap improving its leverage. It mainly bends and straightens, with a small amount of rotation that the muscles above and below control. How it tracks is a whole-leg story: hip control above, ankle range below.",
"feel": "Knee aches are among the most common first-consultation reports: stairs, squats and long sitting are the usual triggers clients name. Record the client's words, which movements they avoid, and any history they offer.",
"look": "In the overhead squat and split stance, the knee should track in line with the toes. Note caving in, wobbling, or a clear difference between sides, and any check stopped for knee pain.",
"moves": [
"Overhead squat",
"Split stance"
]
},
"ankle": {
"desc": "The ankle joint, where the shin bones meet the foot, allows the shin to travel forward over the toes and the foot to point down. Its forward range is one of the few things in the screen with a simple number attached, from the knee-to-wall check. Limited range here quietly reshapes squats and lunges above it.",
"feel": "Clients report stiff ankles in the morning, old sprains that left one side tighter, and heels that have always lifted in squats. Many have never connected their squat shape to their ankles until the check shows it.",
"look": "Knee-to-wall: measure each side in centimetres with the heel down. Around 10 cm is a useful working guide, and a side-to-side gap over about 2 cm is worth writing down. Guides, not verdicts.",
"moves": [
"Knee-to-wall",
"Overhead squat"
]
},
"tmj": {
"desc": "The TMJ is the jaw joint just in front of each ear, where the jaw bone meets the skull. It slides as well as hinges, which is how the mouth opens wide. It is small, busy and closely tied to stress habits like clenching.",
"feel": "Clients report jaw clicking, clenching during effort or sleep, and aching around the ear and temple after stressful periods. It usually comes up as an aside; note it in their words if it matters to them.",
"look": "There is no movement check for the jaw. The practical use in a session is watching for hard clenching during efforts and cueing a relaxed jaw and steady breathing instead.",
"moves": [
"Carry / grip hold"
]
},
"sacroiliac": {
"desc": "The sacroiliac joints sit at the back of the pelvis, linking the spine to the pelvis on each side. They are built for stability, transferring load between the trunk and the legs with very little movement of their own. In a screen, they are observed through overall pelvic control rather than any direct test.",
"feel": "Clients sometimes point to a spot at the back of the pelvis when describing a deep ache after standing or one-sided loading. Record the client's words and where they point; the screen does not sort out sources of pain.",
"look": "In split stance and the carry, observe overall pelvic control: level, centred, and quiet under load. Note any pattern, without naming a joint as the cause.",
"moves": [
"Split stance",
"Carry / grip hold"
]
},
"atlanto-occipital": {
"desc": "The neck joints are the small joints between the cervical vertebrae, guided by the neck muscles. Together they let the head turn, tilt and nod, and they hold the head steady against the loads of training. Their range is easy to compare side to side in conversation before any exercise starts.",
"feel": "Clients report stiffness turning to check a blind spot, one direction clearly tighter than the other, and tension that builds at a desk. Any report of pain travelling into the arm belongs in the client's words in the health notes.",
"look": "During the consultation, note whether the client can turn to look at you comfortably both ways. In the checks, a head that stays stuck forward or tilted is the observable pattern.",
"moves": [
"Overhead squat"
]
},
"thoracic-joints": {
"desc": "The spine joints are the many small joints between vertebrae, plus the discs, that together allow bending, extending and turning in small amounts at each level. The total range looks large, but it is the sum of many small contributions. In training, the aim is usually a spine that can hold a position while the hips do the work.",
"feel": "Clients describe morning stiffness, a back that prefers one position, and movements they have learned to avoid. Their beliefs about their back matter as much as the mechanics, and both belong in the notes.",
"look": "In the hip hinge, the spine should keep one position while the hips travel. In the overhead squat, watch for the trunk folding or the lower back arching as depth increases.",
"moves": [
"Hip hinge",
"Overhead squat"
]
},
"atlanto-axial": {
"desc": "The atlanto-axial joint is the pivot between the first and second neck vertebrae, where a peg of the second bone turns inside a ring of the first. It provides roughly half of all head rotation, which is why it matters in any sport or job involving looking around.",
"feel": "Clients may report that turning the head feels restricted or uneven, often alongside general neck stiffness.",
"look": "Ask the client to look left and right during conversation and note any clear difference in range or ease.",
"moves": [
"Hip hinge",
"Carry / grip hold"
]
},
"acromioclavicular": {
"desc": "The acromioclavicular, or AC, joint is the small joint where the outer end of the collarbone meets the shoulder blade at the point of the shoulder. It lets the blade adjust its angle against the collarbone during arm movement and takes load in pressing and falls onto the shoulder.",
"feel": "Clients point to the very top point of the shoulder for this one, often after a fall onto the shoulder or heavy pressing.",
"look": "In a push-up, watch for one shoulder point sitting higher or the client guarding the top of the shoulder.",
"moves": [
"Push-up",
"Overhead squat"
]
},
"sternoclavicular": {
"desc": "The sternoclavicular, or SC, joint is where the inner end of the collarbone meets the breastbone. It is the only bony joint linking the arm to the trunk, so every reach, press, and carry passes some motion through it.",
"feel": "Clients rarely report it directly; it appears in stories of falls onto the shoulder or direct knocks to the collarbone.",
"look": "In the overhead squat, watch the collarbones and shoulders rising and settling evenly on both sides.",
"moves": [
"Overhead squat",
"Carry / grip hold"
]
},
"radioulnar": {
"desc": "The radioulnar joints are the pair of joints at the top and bottom of the forearm where the radius meets the ulna. Together they let the radius rotate around the ulna, turning the palm up and down, which decides which grips a client can use comfortably.",
"feel": "Clients may say some grips feel awkward or weak, such as palms-up carrying versus palms-down, without knowing why.",
"look": "In a carry, watch which grip the client chooses and whether palm position stays consistent as they tire.",
"moves": [
"Carry / grip hold"
]
},
"metacarpophalangeal": {
"desc": "The metacarpophalangeal joints are the knuckles, where the fingers meet the hand. They bend, straighten, and spread the fingers, and they take the closing force of every grip.",
"feel": "Clients may report stiff knuckles in the morning or hands that ache after gripping-heavy work.",
"look": "In a grip hold, watch all four knuckles closing fully and evenly around the handle.",
"moves": [
"Carry / grip hold"
]
},
"interphalangeal-hand": {
"desc": "The interphalangeal joints are the two small hinges in each finger and the one in the thumb. They fine-tune finger curl, letting the hand wrap objects of different shapes and sizes.",
"feel": "Clients may report fingers that do not fully close, or one finger that avoids bending after an old knock.",
"look": "In a grip hold, watch each finger wrapping fully rather than one staying straight or hooked.",
"moves": [
"Carry / grip hold"
]
},
"thumb-cmc": {
"desc": "The carpometacarpal joint at the base of the thumb is a saddle joint that lets the thumb sweep across the palm to meet the fingers. That opposition is what turns finger closure into a real grip, and this joint does a lot of work in every hold.",
"feel": "Clients often report ache at the base of the thumb when gripping, opening jars, or using tools, especially in the dominant hand.",
"look": "In a carry, watch the thumb wrapping fully over the fingers or handle rather than sitting alongside.",
"moves": [
"Carry / grip hold"
]
},
"lumbar-joints": {
"desc": "The lumbar joints are the discs and small facet joints between the five low-back vertebrae. Together they allow the low back’s share of bending and turning while the hips are meant to do most of the work in lifting patterns.",
"feel": "Low-back stiffness and aches are common reports; what matters for the consultation is which movements feature in the story and how the client moves now.",
"look": "In a hip hinge, watch the low back holding its position while the hips travel back, rather than the back rounding to do the work.",
"moves": [
"Hip hinge",
"Carry / grip hold"
]
},
"pubic-symphysis": {
"desc": "The pubic symphysis is the midline joint at the front of the pelvis, where the two pubic bones meet through a disc of cartilage. It allows only tiny movement, but it takes load whenever the legs work unevenly, as in lunges and change of direction.",
"feel": "Clients may report front-of-pelvis or groin aches in split-stance or wide positions. Record their words and the movements involved.",
"look": "In split stance, watch pelvic level and note any front-of-pelvis reports plainly.",
"moves": [
"Split stance"
]
},
"patellofemoral": {
"desc": "The patellofemoral joint is where the kneecap glides in the groove at the front of the thigh bone as the knee bends and straightens. The kneecap improves the quadriceps’ leverage, and this joint takes high loads in squats, stairs, and lunges.",
"feel": "Front-of-knee aches with stairs, squats, or long sitting are among the most common knee reports in a consultation.",
"look": "In a squat, watch the kneecap tracking over the second toe and note any front-of-knee reports with the depth at which they appear.",
"moves": [
"Overhead squat",
"Split stance"
]
},
"tibiofibular": {
"desc": "The superior tibiofibular joint is the small joint between the shin bone and the head of the fibula just below the outer knee. It moves only slightly, but it is part of how the lower leg and ankle share twisting forces.",
"feel": "Clients rarely report it directly; it appears in outer-knee stories after twists or knocks.",
"look": "No check reads this joint directly. It completes the knee and ankle map on the outer lower leg.",
"moves": [
"Knee-to-wall",
"Split stance"
]
},
"subtalar": {
"desc": "The subtalar joint sits under the ankle joint, between the talus and the heel bone. It lets the foot roll inward and outward, which is how the foot adapts to slopes and uneven ground while the leg stays upright above it.",
"feel": "Clients may describe ankles that roll easily or feet that feel unstable on uneven ground.",
"look": "In split stance, watch the foot adapting to the floor without the arch collapsing or the ankle rolling out.",
"moves": [
"Split stance",
"Knee-to-wall"
]
},
"midfoot-joints": {
"desc": "The midfoot joints are the chain of small joints through the middle of the foot, between the ankle bones and the metatarsals. They let the foot be flexible when it lands and stiffen it into a lever when it pushes off, a dual role every step depends on.",
"feel": "Clients may report midfoot aches after long walks or a foot that feels like it gives way in the middle.",
"look": "In split stance and walking, watch the foot holding its arch as a firm base at push-off.",
"moves": [
"Split stance",
"Knee-to-wall"
]
},
"metatarsophalangeal": {
"desc": "The metatarsophalangeal joints are the toe knuckles, where the toes meet the foot. They bend upward as the heel rises in walking and lunging, and the big toe joint in particular is central to balance and push-off.",
"feel": "Clients may report stiff big toes, forefoot aches in lunges, or avoiding positions that bend the toes back.",
"look": "In split stance, watch the back foot bending at the toes as weight shifts forward over it.",
"moves": [
"Split stance",
"Knee-to-wall"
]
},
"interphalangeal-foot": {
"desc": "The interphalangeal joints are the small hinges along each toe. They let the toes curl and grip, fine-tuning balance and helping the foot adjust to the floor during single-leg work.",
"feel": "Clients may report toes that claw, cramp, or stay stiff during balance tasks.",
"look": "In split stance, watch whether the toes stay long and relaxed or claw at the floor to hold balance.",
"moves": [
"Split stance",
"Knee-to-wall"
]
}
}
};
const ANATOMY_SILHOUETTE = {"front": "M498 2 L552 10 L585 55 L594 120 L588 185 L568 238 L548 262 L610 300 L690 330 L760 375 L800 430 L828 520 L822 640 L800 760 L880 820 L960 900 L992 1010 L985 1130 L940 1210 L895 1245 L855 1180 L838 1060 L812 950 L790 830 L762 720 L735 640 L712 760 L700 950 L706 1150 L720 1330 L735 1520 L728 1750 L715 1980 L712 2140 L700 2210 L760 2215 L762 2245 L640 2248 L628 2200 L640 2050 L628 1850 L620 1650 L600 1450 L560 1300 L520 1200 L436 1300 L396 1450 L376 1650 L368 1850 L356 2050 L368 2200 L356 2248 L234 2245 L236 2215 L296 2210 L284 2140 L281 1980 L268 1750 L261 1520 L276 1330 L290 1150 L296 950 L284 760 L261 640 L234 720 L206 830 L184 950 L158 1060 L141 1180 L101 1245 L56 1210 L11 1130 L4 1010 L36 900 L116 820 L196 760 L174 640 L168 520 L196 430 L236 375 L306 330 L386 300 L448 262 L428 238 L408 185 L402 120 L411 55 L444 10 Z", "back": "M498 2 L552 10 L585 55 L594 120 L588 185 L568 238 L548 262 L610 300 L690 330 L760 375 L800 430 L828 520 L822 640 L800 760 L880 820 L960 900 L992 1010 L985 1130 L940 1210 L895 1245 L855 1180 L838 1060 L812 950 L790 830 L762 720 L735 640 L712 760 L700 950 L706 1150 L720 1330 L735 1520 L728 1750 L715 1980 L712 2140 L700 2210 L760 2215 L762 2245 L640 2248 L628 2200 L640 2050 L628 1850 L620 1650 L600 1450 L560 1300 L520 1200 L436 1300 L396 1450 L376 1650 L368 1850 L356 2050 L368 2200 L356 2248 L234 2245 L236 2215 L296 2210 L284 2140 L281 1980 L268 1750 L261 1520 L276 1330 L290 1150 L296 950 L284 760 L261 640 L234 720 L206 830 L184 950 L158 1060 L141 1180 L101 1245 L56 1210 L11 1130 L4 1010 L36 900 L116 820 L196 760 L174 640 L168 520 L196 430 L236 375 L306 330 L386 300 L448 262 L428 238 L408 185 L402 120 L411 55 L444 10 Z"};
