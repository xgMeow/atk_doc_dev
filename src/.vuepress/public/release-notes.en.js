// Release notes data (English). This file is copied verbatim to the site root
// and is loaded at runtime: edit it, save, reload the page — no rebuild needed.
//
// Shape:
//   groupTitle: heading template, {group} is replaced by the version group (e.g. 4.3)
//   releases: [{ version, date, group?, changes }]
//     version: also the source of the group key (first two segments; 4.3.0-alpha1 → 4.3)
//     date: YYYY-MM-DD; entries are sorted by date descending, the newest day is
//           marked as latest and expanded by default
//     group: optional explicit group key, overrides the value derived from version
//     defaultOpen / isLatest: optional; when omitted both are derived from date
//     changes: [{ type, label?, items }]
//       type: new / improved / fixed / removed / other
//       label: optional category title override
//       items: strings, or { title, items } grouped cards; inline HTML such as
//              <code> and <sup> is rendered as HTML

window.ATK_RELEASE_NOTES = {
  "groupTitle": "v{group}",
  "releases": [
    {
      "version": "4.3.0-alpha1",
      "date": "2026-12-05",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            "Added the near-Moon orbit designer",
            "Added support for custom object icons",
            "Added an interface for configuring the azimuth-elevation mask constraint on objects",
            "Added the multi-segment TLE feature",
            "Secondary development Component: added the 3D property model, FOM, and multi-segment attitude"
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed bugs in the 3D view, sensor pointing, coverage computation, etc."
          ]
        }
      ]
    },
    {
      "version": "4.2.0-rc3",
      "date": "2026-12-05",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            "Added the built-in paper library middleware and the knowledge base management system",
            "FOM: added default parameter settings for the envelope angle"
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed bugs in the 3D view, sensor pointing, coverage computation, etc."
          ]
        }
      ]
    },
    {
      "version": "4.2.0-rc2",
      "date": "2026-11-06",
      "changes": [
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the Chinese character set issue",
            "Fixed several intelligent tool issues",
            "Fixed the data report crash and other issues"
          ]
        }
      ]
    },
    {
      "version": "4.2.0-rc1",
      "date": "2026-10-29",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            "Added interfaces for computing the intersection projection between sensors and terrain",
            "Coverage definitions: added the estimated grid point count and a warning when it is too large"
          ]
        },
        {
          "type": "improved",
          "label": "Improvements",
          "items": [
            "Improved the VGTLinkInterval logic"
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the issue in the predefined dynamic report of the 2411 satellite where, after opening the \"RTN light\" report, selecting a satellite required confirming twice and could not be canceled directly",
            "Fixed the property saving issue when hiding the 2D and 3D view windows",
            "Fixed the secondary development component VGT case",
            "Fixed the current simulation time issue",
            "Fixed the visibility result loading issue",
            "Fixed interface issues in the area coverage report",
            "Fixed the issue where the OK button could not close the property window after saving and reopening the scenario"
          ]
        }
      ]
    },
    {
      "version": "4.2.0-alpha.3",
      "date": "2026-10-26",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            "Added the feedback window",
            "Added coverage support for the secondary development component",
            "Released the simulation base component library",
            "Added the coordinate system plane report for the vector geometry tool",
            "Added the novice guide and changed the interface layout",
            "Added the collision avoidance case document .atk"
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the tool menu not displayed when creating a new object",
            "Fixed the current simulation time and satellite orbital elements",
            "Fixed the nullptr bug in maneuver planning after cutting",
            "Fixed Planning being nullptr in maneuver planning after copy and paste",
            "Fixed Chinese garbled characters in the initial AI window",
            "Fixed the inability to modify the default simulation time format after it is changed",
            "Fixed consecutive keyboard input being recorded only once",
            "Fixed the interface refresh of sensor instantaneous projection",
            "Fixed the azimuth check response, the missing cancel button in sensor instantaneous projection, the area display synchronization and the crash",
            "Fixed the missing icon of the aspect ratio button in the 2D view toolbar",
            "Fixed the file lookup list function call",
            "Fixed the voice and help document navigation"
          ]
        }
      ]
    },
    {
      "version": "4.2.0-alpha.2",
      "date": "2026-10-12",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            "Sensors: instantaneous projection now supports setting multiple projections",
            "Visibility advanced constraints: added the azimuth-elevation mask constraint",
            "Partial area coverage: added the filtered time span coverage area",
            "Added the split and completion intelligent tools"
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the abnormal proximity property interface",
            "Fixed the scale modification of axes, vectors and models",
            "Fixed the incorrect analysis interval skipping in area coverage",
            "Fixed the ground elevation constraint when the target object is an AreaTarget",
            "Fixed the time interval result of the ground track advanced constraint",
            "Fixed viewpoint selection",
            "Fixed the error when opening a scenario that is already open",
            "Fixed file encoding",
            "Fixed the inability to obtain the parent object of the reference axis on the lunar reference frame",
            "Fixed the 3D view property initialization interface",
            "Fixed the missing visibility refresh parameters when applying satellites in maneuver planning",
            "Fixed the segmented display and area calculation of sensor projection",
            "Fixed the parameter type conversion input for sun-synchronous orbits"
          ]
        }
      ]
    },
    {
      "version": "4.2.0-alpha.1",
      "date": "2026-09-30",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            "Data report refactoring",
            "Sensors: added the instantaneous projection interface and 2D display",
            "Coverage definition objects: added saving of grid point area coverage analysis results",
            "FOM: added the envelope angle",
            "Response: added line type and line width settings for visibility and coverage results"
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the vector judgment logic for viewpoint selection",
            "Fixed the drop-down box in the advanced proximity analysis table not shrinking with the header",
            "Fixed the curve chart initialization issue",
            "Fixed the crash in nonlinear calculation of advanced proximity analysis",
            "Fixed unit errors",
            "Fixed several other known bugs"
          ]
        }
      ]
    },
    {
      "version": "4.1.0-alpha.8",
      "date": "2026-09-14",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            {
              "title": "AI Assistant",
              "items": [
                "Web integration and speech recognition",
                "Image input support",
                "Task interruption support",
                "Conversation messages automatically scroll to the bottom"
              ]
            },
            {
              "title": "Visibility and Coverage Analysis",
              "items": [
                "Visibility and coverage results can be saved and loaded, and saved results are displayed directly when a scenario is opened",
                "Dynamic data display for visibility and coverage: added 3D drag callback settings",
                "Area coverage rate report: added statistics",
                "Partial coverage period report: added coverage rate parameter settings"
              ]
            },
            {
              "title": "Scenario Objects",
              "items": [
                "Area target: added area calculation",
                "Point object properties: added orbit-related settings",
                "Sensor swath: added list settings",
                "Further refined radar property parameters",
                "Cluster objects: added pack computation parameters and a corresponding property configuration page",
                "Uncertainty file reading now supports units"
              ]
            },
            {
              "title": "Secondary Development",
              "items": [
                "Added a command controlling whether a Connect scenario saves historical data",
                "Added real-time record-by-record storage"
              ]
            }
          ]
        },
        {
          "type": "improved",
          "label": "Improvements",
          "items": [
            "Improved the efficiency of creating objects in batches, and added batch object deletion and batch missile parameter settings"
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed several known issues"
          ]
        }
      ]
    },
    {
      "version": "4.0.3-rc.1",
      "date": "2026-09-14",
      "changes": [
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed several known issues"
          ]
        }
      ]
    },
    {
      "version": "4.1.0-alpha.7",
      "date": "2026-07-23",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            "Separate dimensions containing only a single simple unit (e.g. m<sup>2</sup>) from compound dimensions; such units serve as compound units while still belonging to the simple dimension system",
            "Secondary development Component: Java dependency library compatible with Linux",
            "Added the Orbit Determination interface program",
            "Secondary development Component: supports Octave calls in the Windows environment",
            "Telemetry simulation synchronization software: added mounting angle to sensor settings",
            "Added model reconstruction related interfaces",
            "Added AI Q&A, agent runtime environment, etc.",
            "Telemetry simulation synchronization software: added Kafka-related settings",
            "Added an interface in GfxPoint to obtain trajectories displayed as Line, along with the corresponding test project",
            "Secondary development Component: updated #include directives in all .cpp files under the directory to reference the path ATKComponent/xxx.h"
          ]
        },
        {
          "type": "improved",
          "label": "Improvements",
          "items": [
            "Improved the underlying basic devices",
            "Optimized and updated the help documentation content"
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed a judgment logic issue with the covariance data time period in advanced proximity analysis and restored the corresponding pipeline test",
            "Fixed the issue of creating a default event for a new missile",
            "Fixed loading of the default scenario file by adopting pugixml, and converted the encoding of DefaultScenario.atk to UTF-8 on Linux",
            "Fixed the issue where property settings for different sensor objects always affected the same object",
            "Fixed radar calculation and communication unit issues",
            "Fixed the issue of adding quick reports",
            "Fixed the visibility cluster object computation control visibility settings"
          ]
        }
      ]
    },
    {
      "version": "4.0.2-rc.1",
      "date": "2026-07-23",
      "changes": [
        {
          "type": "improved",
          "label": "Improvements",
          "items": [
            "Changed the visualization OpenGL version requirement to >= 3.0"
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the loading issue of cluster object sub-objects in visibility; when adding a country region with only one area, no cluster is added",
            "Fixed the abnormal final-frame velocity when a missile is launched at an elevation angle",
            "Fixed the issue of adding quick reports",
            "Fixed the issue where deleted AreaTargets were still displayed",
            "Fixed the issue where deleting a system on the Satellite - Lifetime Prediction interface showed English text in the pop-up prompt",
            "Fixed the crash during maneuver analysis when computing with a small number of TLE elements, and added error tolerance",
            "Fixed the issue where cluster objects added for regions were not registered as dependencies",
            "Fixed the unresponsive issue when generating TLE international designators",
            "Fixed the infinite loop issue when terrain height retrieval is called in parallel"
          ]
        }
      ]
    },
    {
      "version": "4.1.0-alpha.6",
      "date": "2026-07-10",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            "Secondary development Component: batch coordinate conversion",
            "Added a retrieval interface to batch coordinate conversion",
            "Added a path generation method",
            "Added logic for handling nonlinear units such as temperature Kelvin and decibel, as well as compound units containing nonlinear units",
            "Added custom sensors",
            "Added celestial body avoidance angle constraints",
            "Telemetry simulation synchronization software: added sensor settings and pause, resume, start, and shut down ATK functions",
            "Added a specified-time mode to path generation",
            "Added Markdown display to the AI scenario generation tool",
            "Secondary development Component: optimized MATLAB calls by omitting the initATK call",
            "Added cluster object batch computation",
            "Secondary development Component: added dependency on AtGfxEngine",
            "Added a kernel interface to batch coordinate conversion",
            "Secondary development Component: SWIG reference-type wrapper and .VGT optimization",
            "Added a Java calling interface"
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the calculation discrepancy in launch window proximity analysis; added perigee distance limits to the SGP4 propagator and flight direction judgment to rockets",
            "Fixed the Earth avoidance angle issue",
            "Improved the celestial body avoidance angle under solar constraints",
            "Fixed the celestial body avoidance angle being initialized to 0",
            "Fixed the ~1 m position error caused by coordinate conversion when unifying the coordinate system in proximity analysis; fixed issues with launch window proximity analysis when unifying the coordinate system",
            "Fixed the configuration file read/write issue in the telemetry simulation synchronization software",
            "Fixed the natural neighbor FOM issue in the heatmap",
            "Fixed the standard grid issue",
            "Fixed the incorrect satellite epoch when inserting satellites without a seed in constellation design",
            "Fixed the interrelated parameter settings issue on the heatmap interpolation interface"
          ]
        }
      ]
    },
    {
      "version": "4.0.1",
      "date": "2026-07-10",
      "changes": [
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the initialization parameters for TLE generation and lifetime prediction so that Kylin and Windows produce consistent results",
            "Fixed the save/load issue in RealTimePropagator",
            "Fixed the trajectory generation issue for missiles launched at an elevation angle",
            "Fixed the modified gm in Jupiter's Jupiter.xml",
            "Fixed the abnormal program exit after opening the find dialog in reports",
            "Fixed the incorrect x-axis range in visibility when no time period is set",
            "Added a prompt when the 3D view cannot load due to a low OpenGL version"
          ]
        }
      ]
    },
    {
      "version": "4.1.0-alpha.5",
      "date": "2026-06-27",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            "Added offset recording to fix the issue after locating controls via text",
            "Telemetry simulation synchronization software: added true anomaly / mean anomaly switching",
            "Added the AI scenario generation tool",
            "Added some deviation analysis commands"
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the issue where canceling the file selection dialog was not recorded",
            "Fixed the storage of file description information by also saving the indexed path",
            "Fixed the invalid playback of the multi-level epoch menu",
            "Fixed the issue where drag results of maneuver planning segments were not applied to the kernel",
            "Fixed the calculation discrepancy in launch window proximity analysis",
            "Added perigee distance limits to the SGP4 propagator",
            "Added flight direction judgment to rockets",
            "Fixed communication-related unit setting bugs",
            "Fixed some secondary development bugs"
          ]
        }
      ]
    },
    {
      "version": "4.0.1-rc.5",
      "date": "2026-06-27",
      "changes": [
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the crash caused by forcibly creating empty VGT components that are not allowed to be created",
            "Fixed the error introduced into reports by coordinate system conversion"
          ]
        }
      ]
    },
    {
      "version": "4.1.0-alpha.4",
      "date": "2026-06-11",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            "Added a built-in AI module",
            "Secondary development Component: satellite propagator coordinate settings",
            "Added joint motion implementation"
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the bug where visualization had no effect after setting CoverageDefinition parameters via Connect",
            "Fixed the bug where the viewpoint menu was not completely deleted when deleting objects in batch",
            "Fixed the bug where the checked state of the solar avoidance angle was not saved",
            "Fixed the relative position conversion in line-of-sight constraint calculation",
            "Fixed the automatic refresh of terrain parameters when saving CoverageDefinitions",
            "Fixed several bugs in the phasing control unit",
            "Improved and fixed the standard grid division",
            "Fixed CoverageDefinition country region selection to support multi-select and optimized Chinese sorting",
            "Fixed the deadlock issue when the CoverageDefinition response refreshes the interface",
            "Updated the interface logic for sensor target pointing and orientation",
            "Fixed the error when inserting a return segment above the selected segment by right-clicking in maneuver planning",
            "Fixed aircraft turn compatibility with old scenarios",
            "Fixed sensor target pointing"
          ]
        }
      ]
    },
    {
      "version": "4.0.1-rc.4",
      "date": "2026-06-11",
      "changes": [
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the manual display issue for compatibility with lower-version Kylin OS",
            "Fixed the issue where closing a CoverageDefinition's point display while multiple CoverageDefinitions were open halved the point size of other CoverageDefinitions",
            "Fixed the issue where visualization had no effect after setting CoverageDefinition parameters via Connect; no need to convert the interval longitude/latitude to radians when setting",
            "Fixed the incomplete deletion of viewpoint menus when deleting objects in batch; fixed the resource release issue when closing the first 3D window",
            "Fixed the relative position conversion in line-of-sight constraint calculation",
            "Fixed the automatic refresh of terrain parameters when saving CoverageDefinitions",
            "Fixed the attitude type selection bug for rockets and missiles",
            "Fixed the incorrect simulation running time when clicking the interface after a reset",
            "Fixed the issue of a cluster object being set with a Shell with the same name as a satellite",
            "Fixed the issue where the English antenna External FileName should not be followed by a number",
            "Fixed the antenna azimuth issue",
            "Fixed the crash when displaying satellite data",
            "Improved and fixed the realistic ballistic settings of missile objects",
            "Fixed the issue where settings related to the converter method of launcher objects could not be applied after modification",
            "Fixed the incorrect text displayed on the antenna property interface",
            "Fixed the display issue on the cluster object visualization property interface",
            "Fixed the issue on the 2D view trajectory property interface",
            "Fixed the parameter saving issue on the environment property interface"
          ]
        }
      ]
    },
    {
      "version": "4.1.0",
      "date": "2026-05-22",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            {
              "title": "Visibility and Coverage",
              "items": [
                "Grid division model: added standard grid and equal-angle division",
                "Coverage definition country region selection supports multi-select with optimized Chinese sorting",
                "Sensor target pointing: aiming time setting",
                "Area coverage: added cumulative coverage report and curve",
                "Coverage definition and FOM objects: added data file export",
                "Visibility dynamic data configuration interface: added selectable computed objects, temporarily stores modified data, and applies settings uniformly on confirmation",
                "Heatmap: added gradient effect",
                "Heatmap legend: added auto-computed color block width/height setting"
              ]
            },
            {
              "title": "Scenario Objects",
              "items": [
                "Sensor: added swath tool"
              ]
            },
            {
              "title": "Professional Tools",
              "items": [
                "Added proximity analysis message display",
                "Adaptive GⅡⅡ-PCE method",
                "Deviation analysis: added polynomial chaos and Gaussian mixture model"
              ]
            },
            {
              "title": "UI",
              "items": [
                "Aircraft: added STK ephemeris import attitude interface",
                "Translated the Spanish language option"
              ]
            },
            {
              "title": "Secondary Development",
              "items": [
                "Secondary development Component: added objects and functions"
              ]
            }
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            {
              "title": "Visibility and Coverage",
              "items": [
                "Fixed the crash when clicking a static trajectory in coverage",
                "Fixed the static trajectory display issue in coverage",
                "Fixed the bug in exporting longitude/latitude and precision data of CoverageDefinition information",
                "Fixed the bug in obtaining the scenario time of CoverageDefinitions",
                "Fixed the deadlock issue when the CoverageDefinition response refreshes the interface"
              ]
            },
            {
              "title": "Professional Tools",
              "items": [
                "Fixed the display page bugs in the deviation analysis module",
                "Fixed several bugs in the UI recording tool during recording"
              ]
            }
          ]
        }
      ]
    },
    {
      "version": "4.0.1-rc.3",
      "date": "2026-05-22",
      "changes": [
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the interface update issue after selecting a file on the TLE satellite insertion interface",
            "Fixed translation issues",
            "Fixed the line type conversion issue in static trajectory display and dynamic connection lines",
            "Fixed the crash when retrying visibility dynamic data that was not set initially",
            "Optimized uncertainty file reading: added point-count reading and judgment, removal of redundant pitch angle data, etc.",
            "Fixed the issue where adding a country to an AreaTarget by default adds all its regions and creates a cluster object containing these region objects"
          ]
        }
      ]
    },
    {
      "version": "4.0.1-rc.2",
      "date": "2026-05-16",
      "changes": [
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the issue where newly created vehicles, ships, submarines, and missiles were inserted halfway into the ground",
            "Fixed the extra point in the trajectory on the interface when creating multiple objects via secondary development",
            "Fixed calculation issues such as response time in area coverage",
            "Fixed the issue of obtaining CoverageDefinition height when no terrain data is available",
            "Fixed the issue where the area coverage grid point FOM report had no valid data when FOM was not displayed",
            "Added data range judgment to CoverageDefinition grid point import, added prompts, and updated translations",
            "Fixed the import of grid point files by halving the longitude/latitude interval",
            "Fixed the real-time update of computed objects by FOM",
            "Fixed the missing parameters when copying sensors",
            "Fixed the invalid 2D y-position setting of the heatmap legend",
            "Fixed the crash caused by a child thread directly calling main-thread UI refreshes such as area coverage when batch-inserting satellites in constellation design; changed to signal-slot notification",
            "Fixed the FOM object obtaining the uncertainty target object",
            "Fixed the ineffective parallelism when the number of sub-regions is 1; added parallelism considering points in area coverage",
            "Fixed the modification of Saturn's gravitational constant gm"
          ]
        }
      ]
    },
    {
      "version": "4.0.1-rc.1",
      "date": "2026-05-06",
      "changes": [
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the LoadPost modification for launch and launch-inertial",
            "Fixed the issue where valid values could not be applied after adding validity checks to satellite orbit properties",
            "Fixed the total time period of FOM calculation following the object correction",
            "Fixed the abnormal crash when displaying 3D curves on Kylin",
            "Fixed the save/load error after modifying the VGT launch frame"
          ]
        }
      ]
    },
    {
      "version": "4.0.0-rc.10",
      "date": "2026-04-10",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            "Secondary development Component: IAccess interface"
          ]
        },
        {
          "type": "improved",
          "label": "Improvements",
          "items": [
            "Improved the secondary development Component Java wrapper to be compatible with low-version Linux 1.8.0"
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed issues in the launch segment and differential correction of maneuver planning",
            "Fixed the area coverage report"
          ]
        }
      ]
    },
    {
      "version": "4.0.0-rc.9",
      "date": "2026-04-07",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            "Updated the help manual content"
          ]
        },
        {
          "type": "improved",
          "label": "Improvements",
          "items": [
            "Improved satellite naming when inserting satellites in advanced constellation design",
            "Improved the quaternion value jump issue in the selectAxes report"
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the issue where VVLH, Ecf, and Eci angles were not effective",
            "Fixed the mean motion data conversion issue",
            "Fixed the abnormal client exit after the server rejects a request"
          ]
        }
      ]
    },
    {
      "version": "4.0.0-rc.8",
      "date": "2026-03-31",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            "Added space station phasing maneuver scheme design software",
            "Added VGT secondary development command support",
            "Kernel: added a parsing algorithm for JSON-format CCSDS OMM ephemeris",
            "Added ATK server project compilation scripts; supports batch registration",
            "Added cross-platform character encoding processing capability",
            "Added support for SPK ephemeris and related data files",
            "Further enhanced the ballistic coefficient inversion kernel algorithm in lifetime prediction"
          ]
        },
        {
          "type": "improved",
          "label": "Improvements",
          "items": [
            "Optimized <code>RealTime</code> interface calls to support setting kernel parameters to the interface via secondary development",
            "Improved the border style of the calculation prompt window in the collision avoidance tool",
            "Optimized the include-file logic when adding sensors"
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the abnormal interface refresh after copying objects",
            "Fixed the abnormal program exit caused by viewpoint switching",
            "Fixed the abnormal altitude data retrieval",
            "Fixed the issue where 3D terrain analysis could not be performed on other planets",
            "Fixed the inconsistent rocket ephemeris after the default ballistic generation function was switched from 0 to 1",
            "Corrected heatmap interpolation calculation results; fixed abnormal display on the uncertainty interface",
            "Fixed the time conversion error when sensors generate visualization data",
            "Fixed the alignment issue caused by deleting the sequence number when modifying the visibility statistics report (relative time)",
            "Fixed the issue where results could not be generated after modifying parameters such as the coverage time period (relative time)",
            "Fixed the abnormal refresh of coverage analysis results",
            "Fixed the issue where re-registration failed when the port was not listening on Kylin OS",
            "Fixed the abnormal 2D box-select zoom function"
          ]
        }
      ]
    },
    {
      "version": "4.0.0-rc.7",
      "date": "2026-03-23",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            "Added the change interface returning WGS84",
            "Added support for CGCS2000 geodetic coordinate system parameters",
            "Added the ballistic coefficient inversion kernel algorithm in lifetime prediction",
            "Added an ephemeris propagation prompt window"
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the issue where dynamic contour lines in the heatmap incorrectly cleared static data",
            "Fixed the issue where the heatmap did not sample with custom boundaries",
            "Fixed the heatmap sampling calculation logic and null-data handling",
            "Fixed the border style issue of the calculation prompt window in the collision avoidance tool",
            "Fixed the abnormal program exit caused by viewpoint switching",
            "Fixed the include-file logic issue when adding sensors"
          ]
        }
      ]
    },
    {
      "version": "4.0.0-rc.6",
      "date": "2026-03-12",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            "Heatmap: added a contour line calculation interface",
            "Response time and data age: added the <code>ignore gap</code> interface"
          ]
        },
        {
          "type": "improved",
          "label": "Improvements",
          "items": [
            "Optimized the FOM interface",
            "Supplemented VGT component interfaces",
            "Optimized the XGB FOM response time and added start/end gap options for data age"
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the compatibility crash of embedded antennas in transmitters and receivers in old scenarios",
            "Fixed the abnormal character encoding in data reports",
            "Fixed the abnormal modification on the response time interface",
            "Fixed the unavailable delete button on the report style configuration interface on Kylin OS"
          ]
        }
      ]
    },
    {
      "version": "4.0.0-rc.5",
      "date": "2026-02-09",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            "Heatmap visualization property page: added grid interpolation settings interface and related parameters",
            "Advanced proximity analysis: calculation time is displayed in the message view"
          ]
        },
        {
          "type": "improved",
          "label": "Improvements",
          "items": [
            "Improved the 2D heatmap legend drawing interface",
            "Optimized the sampling point algorithm for advanced proximity analysis",
            "Improved lifetime prediction compatibility: added the position and velocity information corresponding to the orbit epoch when inserting satellite objects from TLE",
            "Opening a scenario filters <code>.atk</code> files by default",
            "Optimized the custom time control"
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the TLE download tool exception",
            "Fixed the abnormal crash after deleting an RPO segment",
            "Fixed the program crash caused by switching themes after adding a coordinate system to a satellite",
            "Fixed the grid check tool: automatic point selection became ineffective after modifying CoverageDefinitions",
            "Fixed the interface scaling adaptation issue",
            "Fixed the mismatch between MC method inputs and output results",
            "Fixed the issue where no object was selected when the coverage output FOM static value report",
            "Fixed the incorrect attitude calculation when the propagator is maneuver planning",
            "Fixed the issue where old ephemeris data was not deleted when switching to a new propagator attitude",
            "Fixed the abnormal scenario file directory on Kylin OS"
          ]
        }
      ]
    },
    {
      "version": "4.0.0-rc.4",
      "date": "2026-02-02",
      "changes": [
        {
          "type": "improved",
          "label": "Improvements",
          "items": [
            "Proximity analysis supports input by international designator",
            "Improved the adaptive interface",
            "Optimized the laser proximity analysis AER report",
            "Avoided repeated terrain calculation to improve performance"
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            {
              "title": "Core Computation and Rendering",
              "items": [
                "Fixed the issue where ultra-large AreaTargets could not be drawn and froze the interface",
                "Fixed the inconsistency between AreaTarget boundary labels and interface display",
                "Fixed the abnormal data display boundary display",
                "Fixed the orbit path filter exception; updated some translations"
              ]
            },
            {
              "title": "Kylin OS Compatibility",
              "items": [
                "Fixed the abnormal label text display on Kylin OS",
                "Fixed the automatic exit when loading constellations on Kylin OS",
                "Fixed the abnormal creation of scenario file directories on Kylin OS"
              ]
            },
            {
              "title": "Propagators and Components",
              "items": [
                "Added <code>lastError</code> handling and error tolerance logic to the SGP4 propagator; consolidated 4 SGP4 implementations into 2",
                "Fixed crashes caused by setting satellite attitudes, constellation design, etc. in components",
                "Fixed the failure of <code>realtime</code> scripts when the time is 0",
                "Fixed the <code>Ephemeris</code> processing exception"
              ]
            },
            {
              "title": "Units and Configuration",
              "items": [
                "Added <code>Connect</code> and <code>ConnectReport</code> module configurations in <code>DimUnitAPI</code>, and unified the configuration saving method of the 5 module types into <code>AsUnitModuleConfigSaveToXml</code>",
                "Changed the <code>UnitType</code> of the <code>EpSec</code> time unit in all predefined reports from 3 to 0, then back to 3 (finally kept as 3)",
                "Removed all Qt-related dependencies from the unit module manager class <code>CUnitModuleManager</code>"
              ]
            },
            {
              "title": "Program Stability and UI",
              "items": [
                "Improved the program safe-exit logic",
                "Fixed the issue where the ATK scenario file extension was replaced with <code>.atk</code>",
                "Fixed the crash when switching the interface attitude type to Euler angles",
                "Fixed the nulling of the FOM object parameter pointer"
              ]
            }
          ]
        }
      ]
    },
    {
      "version": "4.0.0-rc.3",
      "date": "2026-01-26",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            "Antenna objects, transmitter embedded antennas, and receiver embedded antennas support external antenna files"
          ]
        },
        {
          "type": "improved",
          "label": "Improvements",
          "items": [
            "Unified the global default units and report common unit configuration into <code>./config/unit.xml</code>",
            "Optimized the About - Settings - Units interface (<code>CUiDimensionUnitWin</code>) and the dimension unit enumeration",
            "Optimized the laser analysis tool report and interface display",
            "Optimized the header format of the navigation accuracy <code>best n</code> report",
            "Optimized the content of the laser proximity analysis AER report"
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the abnormal heatmap display in area coverage",
            "Fixed issues related to filtering SSC numbers in TLE files during proximity analysis",
            "Fixed issues with satellite TLE data settings, object copy/paste, sensor parameter retrieval, and old-version satellite attitude parameter settings",
            "Fixed crashes caused by satellite attitude settings, constellation design, etc. in components",
            "Fixed the issue where the orbit wizard and TLE file interface could not be brought to the front when calling the satellite object interface via secondary development",
            "Fixed the issue where deleting a CoverageDefinition object after area coverage calculation still left residual visualization",
            "Fixed launch trajectory related issues in launch window proximity analysis",
            "Fixed the program crash caused by frequently dragging windows during 3D recording",
            "Fixed the issue where the program could not exit normally on Kylin OS",
            "Fixed the abnormal program exit after opening a scenario",
            "Fixed the inconsistency between coverage data display and report display"
          ]
        }
      ]
    },
    {
      "version": "4.0.0-rc.2",
      "date": "2026-01-19",
      "changes": [
        {
          "type": "improved",
          "label": "Improvements",
          "items": [
            "Data reports use a monospaced font on Kylin OS",
            "Optimized the translations for nonlinear calculation in advanced proximity analysis",
            "Optimized the risk file usage logic and removed redundant code",
            "Changed the date unit dimension name <code>Date</code> to <code>DateTime</code>",
            "Each report enters its configuration interface through properties; the unit configuration button (<code>UnitConfig</code>) below supports unit configuration for specific report elements"
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the abnormal heatmap display in area coverage",
            "Fixed the first-frame jump issue in RealTime",
            "Fixed the calculation error in the time period intersection function",
            "Fixed the issue where the AreaTarget line-of-sight constraint did not use the corrected position",
            "Fixed the incorrect data in the <code>EcfAligndVel</code> and <code>VVLHCBF</code> reports",
            "Improved laser proximity analysis: updated translations, added parallel processing, and optimized the algorithm for efficiency; re-added <code>AtTest</code> to the solution",
            "Fixed the secondary development interface for retrieving the latitude, longitude, and altitude sequence of an object within a specified time period",
            "Fixed the time setting and retrieval functions of <code>setTimeUTC</code> / <code>getTimeUTC</code> in the <code>CCustomLineEdit</code> control",
            "Fixed the scenario object handling when adding the post-collision trajectory satellite to the scenario in collision avoidance; optimized the compatibility of the time period intersection function",
            "Fixed dashed chart - 3D curve to support unit configuration",
            "Fixed the <code>VGTAxesTopocentric</code> kernel calculation error"
          ]
        }
      ]
    },
    {
      "version": "4.0.0-rc.1",
      "date": "2026-01-12",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            {
              "title": "Visibility and Coverage Analysis",
              "items": [
                "Object coverage analysis trajectory and highlighted heatmap display",
                "Heatmap legend position, row, column, and other property configuration"
              ]
            },
            {
              "title": "Visualization",
              "items": [
                "The <code>GlobeManager</code> interface supports loading, hiding, adding, and deleting layers of elevation imagery in TIF, TMS, and TDB formats",
                "3D display of AreaTargets",
                "Attitude sphere handling in the new framework"
              ]
            },
            {
              "title": "Professional Tools",
              "items": [
                "Advanced proximity analysis and covariance propagation (supporting satellite HPOP propagation)",
                "Laser correlation analysis (<code>LaserCat</code>)",
                "Development of attitude models for the algorithm models required by the generic Mover object",
                "Satellite property attitude object model — aligned constrained attitude"
              ]
            },
            {
              "title": "Scenario Objects",
              "items": [
                "Area target display properties",
                "Attitude sphere"
              ]
            },
            {
              "title": "UI",
              "items": [
                "Deviation analysis tool",
                "UI recording tool",
                "Attitude sphere: added VGT"
              ]
            },
            {
              "title": "Secondary Development",
              "items": [
                "Supports Python calls in Connect Mode and Component Mode on Kylin V4 OS"
              ]
            }
          ]
        }
      ]
    },
    {
      "version": "4.0.0-rc.0",
      "date": "2026-01-05",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            {
              "title": "Visibility and Coverage Analysis",
              "items": [
                "Coverage definition objects support adding by country and other regions",
                "Visibility supports dynamic data display of custom parameters",
                "Coverage supports dynamic FOM data display",
                "Visibility calculation supports time constraints",
                "Optimized visibility reports: relaxed the conditions for multi-to-multi output communication detail reports, added the relative time parameter, and added local time and local solar time options to custom visibility reports",
                "Coverage definitions support grid point file import"
              ]
            },
            {
              "title": "Visualization",
              "items": [
                "Coordinate system vector display",
                "Contour line display, range circles",
                "Configurable viewpoint field of view",
                "Viewpoint along vector direction",
                "3D screen recording",
                "3D sensor display with distance constraints",
                "Sensor coordinate system vector display",
                "Supports configuring elevation data in scenarios and provides a kernel elevation retrieval interface",
                "Optimized the 3D model file path logic"
              ]
            },
            {
              "title": "Professional Tools",
              "items": [
                "UI recording tool",
                "Collision avoidance: input supports scenario objects",
                "Advanced proximity analysis, covariance propagation",
                "New batch coordinate conversion",
                "EOP data compatible with the CSV file format from the Celestrak website",
                "Vector geometry tool: added DepAPI dependency relationships in the model library, dependency property display, and circular dependency interception",
                "Added dependency reminders to the model library deletion function in maneuver planning and support dependency relationship checks for model objects",
                "Script tool: added the ATK built-in Lua library client",
                "Client drawing toolbar: export, move, zoom, restore, grid, data cursor, legend, and other functions",
                "Attitude reports support custom reference axes; Euler12 elements support custom reference axes",
                "Built-in data reports: longitude/latitude/altitude, position/velocity (fixed/J2000), attitude quaternion (selected reference frame)",
                "Three types of Classical Elements (<code>OrbElem</code>) and 6 new report calculation values",
                "Development of attitude models for the algorithm models required by the generic Mover object",
                "Real-time orbit propagation"
              ]
            },
            {
              "title": "Scenario Objects",
              "items": [
                "Sensor pointing",
                "Area target display properties",
                "Elevation ellipse",
                "Chain object data report"
              ]
            },
            {
              "title": "UI",
              "items": [
                "Advanced proximity analysis: interface for the evolution of the three ellipsoid semi-axis lengths over time, with a dropdown option box added to the interface",
                "Query the satellite database to export TLE and create SatelliteSystem objects",
                "Ephemeris import supports selecting the columns to read",
                "Ephemeris conversion tool parameter saving",
                "Software registration method (QR code)",
                "Antenna objects: added pointing properties",
                "Objects: added time constraint properties",
                "Deviation analysis tool",
                "3D view viewpoint selection",
                "Supports inserting AreaTarget objects by selecting country/province boundaries",
                "Sensor pointing properties",
                "Covariance propagation interface"
              ]
            },
            {
              "title": "Secondary Development",
              "items": [
                "RealTime mode: added commands for adding single-frame attitude/orbit data",
                "Supports Python script operations on Kylin V10",
                "Supports a client connecting to multiple ATK instances (via different IDs)",
                "Synchronous operations between secondary development dynamic libraries and the interface"
              ]
            },
            {
              "title": "Documentation",
              "items": [
                "Updated the help documentation",
                "Improved the secondary development command usage instructions",
                "Supplemented the professional tool module documentation"
              ]
            }
          ]
        },
        {
          "type": "improved",
          "label": "Improvements",
          "items": [
            "Ephemeris import: added duplicate ephemeris handling logic",
            "Optimized the vector geometry tool",
            "Custom coordinate system output reports only allow selecting a custom coordinate system or axis once",
            "Improved the ephemeris file import process",
            "Optimized rocket trajectory calculation",
            "Optimized the antenna orientation component",
            "Improved AreaTarget display properties",
            "Maneuver planning: added the RPO segment",
            "Componentized the object property interface and maneuver planning interface",
            "Standardized the data interfaces of maneuver planning management classes",
            "Report customization: added row information",
            "Secondary development: supplemented and improved object property operation interfaces, and added tool operation interfaces for proximity analysis, visibility, constellation design, etc.",
            "Improved object property operation commands",
            "Optimized MATLAB calls: omitted initialization calls, avoided repeated JAR loading, and set the default output path",
            "Revised and improved the design framework to support multi-threaded calls"
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the interface display and translation issues of laser correlation analysis (<code>LaserCat</code>)",
            "Fixed the interface display and translation issues of the nonlinear tool in advanced proximity analysis"
          ]
        }
      ]
    },
    {
      "version": "3.7.0-rc.1",
      "date": "2025-10-26",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            {
              "title": "Scenario Objects",
              "items": [
                "Sensor pointing: added new types Spinning, Grazing Alt, and Targeted",
                "Area targets support insertion by selecting countries and regions",
                "3D view advanced settings properties",
                "Vehicles and other objects support importing STK ephemeris",
                "Objects: added built-in 3D models",
                "Rockets and missiles: added built-in data reports"
              ]
            },
            {
              "title": "Analysis Tools",
              "items": [
                "Vector geometry tool: added the AngleConstant type",
                "Built-in client drawing functions: added data cursor, legend, and other features"
              ]
            },
            {
              "title": "Maneuver Planning",
              "items": [
                "Orbit segment types: added the follow segment",
                "Computed quantities/constraints: added MeanMotion, DelaunayElems, and SegMeanRev",
                "RPO: added segment types such as Coast and GEOTargetDrift"
              ]
            },
            {
              "title": "Visualization",
              "items": [
                "Visualization of coordinate axes and vectors for Facilities, ships, and other objects"
              ]
            },
            {
              "title": "Computational Kernel",
              "items": [
                "Date formats: added BeiDou Time and GPS Time"
              ]
            },
            {
              "title": "Secondary Development",
              "items": [
                "Connect: added interfaces for planet commands, sensor pointing, 3D models, 3D relative trajectories, RPO segments, and follow segments",
                "Component: added STK ephemeris import interface, RPO segments, and follow segments"
              ]
            }
          ]
        },
        {
          "type": "improved",
          "label": "Improvements",
          "items": [
            "The STK ephemeris propagator supports importing ephemeris files of any celestial body and coordinate system",
            "Chain objects support data report customization",
            "Attitude reports in data reports support selecting custom reference axes",
            "Improved the built-in Connect examples and added a Qt project example"
          ]
        }
      ]
    },
    {
      "version": "3.6.6",
      "date": "2025-09-13",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            {
              "title": "Maneuver Planning",
              "items": [
                "Segment computed quantities: added script expressions, supporting multi-level nested computed quantities"
              ]
            },
            {
              "title": "Analysis Tools",
              "items": [
                "ATK scripts support simple matrix operations, plotting, and custom interface construction",
                "Integration menu: added the ATK built-in client"
              ]
            }
          ]
        },
        {
          "type": "improved",
          "label": "Improvements",
          "items": [
            "Data reports use a monospaced font on Kylin OS"
          ]
        }
      ]
    },
    {
      "version": "3.6.4",
      "date": "2025-07-30",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            {
              "title": "Scenario Objects",
              "items": [
                "Chain object data report type"
              ]
            },
            {
              "title": "Others",
              "items": [
                "Recording of dependency relationships between algorithm models, and prompts for model deletion impacts and circular dependencies",
                "Basic framework for terrain height processing"
              ]
            }
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the field of view offset issue of high-latitude area objects"
          ]
        }
      ]
    },
    {
      "version": "3.6.3",
      "date": "2025-07-18",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            {
              "title": "Scenario Objects",
              "items": [
                "Solar illumination intensity and celestial body occlusion report"
              ]
            },
            {
              "title": "Analysis Tools",
              "items": [
                "Area coverage: added partial coverage report"
              ]
            }
          ]
        },
        {
          "type": "improved",
          "label": "Improvements",
          "items": [
            "In the orbit generation wizard, the approximate altitude and approximate number of revolutions of sun-synchronous repeating orbits now update responsively in relation to each other",
            "Visibility, coverage, and link objects support automatically updating related results after object parameters are modified"
          ]
        }
      ]
    },
    {
      "version": "3.6.2",
      "date": "2025-07-15",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            {
              "title": "Computational Kernel",
              "items": [
                "EOP data: added compatibility with the CSV file format from the Celestrak website"
              ]
            },
            {
              "title": "Tools",
              "items": [
                "Interface automation: supports recording common interface operations and saving/loading ATK interface automation files"
              ]
            }
          ]
        }
      ]
    },
    {
      "version": "3.6.1",
      "date": "2025-07-07",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            {
              "title": "Analysis Tools",
              "items": [
                "FOM: added color scale start/end color variables"
              ]
            },
            {
              "title": "Computational Kernel",
              "items": [
                "Added support for some dimension units",
                "Kernel event system: added an event callback mechanism for objects of a generalized type"
              ]
            }
          ]
        },
        {
          "type": "improved",
          "label": "Improvements",
          "items": [
            "Handling of Lambert segment solving failures under specific boundary conditions",
            "The launch segment (Launch) registers model internal properties, which can now be viewed in the property inspector and used in the script tool",
            "Logic related to sensor boundary point drawing",
            "Basic input controls with units, integrated with the kernel unit system"
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the control variable check issue of the Lambert segment in maneuver planning"
          ]
        }
      ]
    },
    {
      "version": "3.6.0",
      "date": "2025-06-10",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            {
              "title": "Maneuver Planning",
              "items": [
                "Maneuver planning: added the inherited segment",
                "Maneuver planning: added the global parameter interface"
              ]
            },
            {
              "title": "Scenario Objects",
              "items": [
                "Satellites support CTLE",
                "Sensor types"
              ]
            },
            {
              "title": "Visualization",
              "items": [
                "Visualization: added three animation modes — step mode, multiplier mode, and real-time mode"
              ]
            }
          ]
        },
        {
          "type": "improved",
          "label": "Improvements",
          "items": [
            "Advanced proximity analysis: added common sorting",
            "The batch coordinate conversion tool is integrated into the vector geometry tool",
            "Improved the time precision of visualization data to the 1e-9 second magnitude",
            "Decoupled the visualization module from the ATK main program; the visualization module is now dynamically loaded after startup",
            "Updated EOP data files"
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the ephemeris splicing issue of reverse sequence segments",
            "Fixed the MATLAB return value and error display in the script tool"
          ]
        },
        {
          "type": "removed",
          "label": "Removed",
          "items": [
            "Removed the old PDF help documentation"
          ]
        }
      ]
    },
    {
      "version": "3.5.2",
      "date": "2025-05-20",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            "Maneuver planning supports calculation results from custom scripts",
            "Maneuver planning: added inheritance relationships, inheritance states, and transfer states",
            "Space-time geometry: added some predefined elements",
            "ATK integration: added the Console Notebook",
            "Advanced proximity analysis: added custom reports",
            "Date format for scenario epoch seconds",
            "ATK command-line arguments"
          ]
        },
        {
          "type": "improved",
          "label": "Improvements",
          "items": [
            "Script tool: added runtime error messages",
            "The ATK script interpreter supports chained comparisons, logical operations, flow control, and increment/decrement operations",
            "The 2D view supports dynamically loading the corresponding version of the dynamic library based on the OpenGL version"
          ]
        }
      ]
    },
    {
      "version": "3.5.1",
      "date": "2025-04-30",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            "Kylin OS compilation support",
            "ATK script interpreter",
            "TLE generation tool report"
          ]
        },
        {
          "type": "improved",
          "label": "Improvements",
          "items": [
            "Deviation analysis result display"
          ]
        }
      ]
    },
    {
      "version": "3.5.0",
      "date": "2025-04-16",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            {
              "title": "Visibility and Coverage Analysis",
              "items": [
                "Area target (AreaTarget)",
                "FOM object"
              ]
            },
            {
              "title": "Communication",
              "items": [
                "Complex receiver model, complex transmitter model",
                "Antenna object"
              ]
            },
            {
              "title": "Objects",
              "items": [
                "Missile object"
              ]
            },
            {
              "title": "Vector Geometry",
              "items": [
                "Vector geometry tool"
              ]
            },
            {
              "title": "Visualization",
              "items": [
                "Missile object visualization",
                "Three animation modes: step mode, multiplier mode, and real-time mode"
              ]
            },
            {
              "title": "Maneuver Planning",
              "items": [
                "Engine model",
                "Advanced proximity analysis module",
                "Launch proximity analysis module"
              ]
            }
          ]
        },
        {
          "type": "improved",
          "label": "Improvements",
          "items": [
            {
              "title": "Visibility and Coverage Analysis",
              "items": [
                "Basic visibility coverage functions with improved computation efficiency and accuracy",
                "Basic area coverage functions with improved computation efficiency and accuracy"
              ]
            },
            {
              "title": "Communication",
              "items": [
                "Link object implementing multi-hop links",
                "External antenna pattern import"
              ]
            },
            {
              "title": "Objects",
              "items": [
                "Cross-celestial-body object reports",
                "Prediction accuracy for near-Earth, Earth-Moon, and lunar orbit"
              ]
            },
            {
              "title": "Visualization",
              "items": [
                "Supports vector geometry visualization",
                "Supports cross-central-body display for other objects (e.g., loading a Facility on the lunar surface)",
                "osgEarth supports rendering on low-end domestic GPUs (JM 7-series graphics cards)",
                "Visibility adapts to cross-central-body scenarios",
                "2D/3D display of visibility coverage, with configurable and dynamic heatmap properties"
              ]
            },
            {
              "title": "Maneuver Planning",
              "items": [
                "Launch segment: added the position and velocity of the injection point"
              ]
            },
            {
              "title": "Software Help Documentation",
              "items": [
                "Optimized the web-based manual",
                "Help button redirection in the software interface"
              ]
            },
            {
              "title": "Initial Orbit Generation",
              "items": [
                "Supports any celestial body"
              ]
            },
            {
              "title": "UI",
              "items": [
                "Improved the vector geometry tool interface",
                "Optimized the 2D curve report display",
                "Optimized the time progress bar precision",
                "Communication link module interface: added new requirement responses"
              ]
            },
            {
              "title": "Secondary Development",
              "items": [
                "Component supports MATLAB calls with improved usability"
              ]
            }
          ]
        }
      ]
    },
    {
      "version": "3.0.0",
      "date": "2024-11-11",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            {
              "title": "Kernel",
              "items": [
                "Further improved the orbit maneuver differential correction algorithm; added the HPOP-v2 option to the propagator algorithm",
                "Satellite system object, rocket object, and SatelliteCollection object",
                "Satellite objects: added TOD, MOD, and other coordinate systems",
                "Maneuver planning: enriched the coordinate system",
                "Point object state, attitude, and covariance interfaces",
                "Vector geometry"
              ]
            },
            {
              "title": "UI",
              "items": [
                "Vector geometry interface",
                "Reentry & recovery tool",
                "External data ephemeris file import tool",
                "Dark theme"
              ]
            },
            {
              "title": "Visualization",
              "items": [
                "Enhanced 3D display with CBI, ecliptic plane, equatorial plane, rays, and other effects",
                "3D local viewpoint: added point and coordinate selection and OverLay objects",
                "3D objects: added lighting adjustment",
                "3D objects: point size setting",
                "Satellite systems displayed as points"
              ]
            },
            {
              "title": "Secondary Development",
              "items": [
                "Supports secondary development in Python",
                "Supports MATLAB component-mode secondary development (calling ATK through Java, with Java type up/down conversion)"
              ]
            }
          ]
        },
        {
          "type": "improved",
          "label": "Improvements",
          "items": [
            {
              "title": "Kernel",
              "items": [
                "Orbit generation wizard",
                "Differential correction solver for maneuver planning",
                "Summary reports of maneuver planning segments: the reference coordinate system can be freely selected, with additional summary data"
              ]
            },
            {
              "title": "UI",
              "items": [
                "Insert object dialog: added central body selection",
                "Modified the interfaces corresponding to the simple model algorithms of transmitter and receiver objects",
                "2D toolbar: added a 2:1 aspect ratio button",
                "Improved the satellite HPOP, three-body gravity, and maneuver planning three-body gravity model algorithms",
                "Adjusted the ATK program restart logic"
              ]
            },
            {
              "title": "Visualization",
              "items": [
                "2D: added Miller and Sinusoidal projections",
                "2D: optimized SatelliteSystem drawing",
                "Improved the interface functions related to the multi-to-multi asynchronous parallel computation feature of the visibility coverage module",
                "Optimized the local viewpoint display of Facilities, GroundVehicles, etc. in 3D, and implemented global coordinate axis vector drawing centered on entities such as aircraft, Facilities, and ships"
              ]
            }
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the issue where celestial bodies were not visible in parts of the local viewpoint area"
          ]
        }
      ]
    },
    {
      "version": "2.4.0",
      "date": "2024-10-10",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            "3D: added equatorial and ecliptic plane radiation line drawing"
          ]
        },
        {
          "type": "improved",
          "label": "Improvements",
          "items": [
            "Optimized the orbit maneuver differential correction algorithm"
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed several known interface issues"
          ]
        }
      ]
    },
    {
      "version": "2.3.0",
      "date": "2024-07-23",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            "2D/3D views support switching central bodies",
            "2D/3D window names and property page names include counts and central bodies",
            "3D: added property settings such as lighting effects for simulation objects, window background colors, and time attribute display",
            "Planet rendering with configurable trajectory colors and other properties for planet objects",
            "Dark interface theme",
            "Reentry & recovery tool module",
            "Component Mode: added Java language interface support",
            "Connect supports Python calls, including functions and variables, rich text, 2D curve charts, file reading (load), and organizing returned 2D arrays (supporting txt, csv)"
          ]
        },
        {
          "type": "improved",
          "label": "Improvements",
          "items": [
            "Unified fixed-frame and inertial-frame trajectories into the orbit system",
            "Local viewpoint data of air targets such as satellites and aircraft is implemented using the celestial body manipulator",
            "Optimized the dock fullscreen/exit-fullscreen effects and the switching between dock fullscreen and window modes for visualization windows",
            "Improved the interface functions related to the multi-to-multi asynchronous parallel computation feature of the visibility coverage module"
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed several known interface issues",
            "Improved the unfriendly selection behavior in ATK"
          ]
        }
      ]
    },
    {
      "version": "2.2.0",
      "date": "2024-05-07",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            "Released a Kylin OS test version",
            "Visibility coverage module supports multi-to-multi computation",
            "3D visualization: added planetary system display",
            "Connect Mode: added control functions for the coverage analysis tool"
          ]
        },
        {
          "type": "improved",
          "label": "Improvements",
          "items": [
            "2D: revised the window counting method and added settings to save default 2D toolbar properties to the configuration file",
            "Revised the drawing order of some text"
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the drawing restrictions of the 2D area coverage heatmap"
          ]
        }
      ]
    },
    {
      "version": "2.1.0.1",
      "date": "2024-03-29",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            "Connect Mode: added control functions for the visibility analysis tool"
          ]
        },
        {
          "type": "improved",
          "label": "Improvements",
          "items": [
            "Made several modifications for Kylin OS compatibility"
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the issue where advanced constellation design could not insert all satellites",
            "Fixed the issue where closing the constellation design window did not clear data",
            "Fixed the issue where clicking a position on the 2D map could not refresh the Facility position shown in the Facility property interface"
          ]
        }
      ]
    },
    {
      "version": "2.1.0.0",
      "date": "2024-03-29",
      "changes": [
        {
          "type": "new",
          "label": "New Features",
          "items": [
            "The About window supports displaying the feature changes for each version release",
            "3D: added a property page for modifying the background color and displaying the simulation time",
            "2D view: added Miller, Mollweide, and Sinusoidal projections, and a time display box",
            "Connect Mode: added RPO parameter setting and retrieval functions",
            "Connect Mode: added Lambert segment control functions",
            "Connect Mode: added SatelliteCollection control functions",
            "Component Mode Python implementation (dependency directory <code>IntegratingWithATK/component/Python</code>)",
            "Connect Mode Python implementation (dependency directory <code>IntegratingWithATK/connect/Python</code>)",
            "Initial segment coordinate system properties",
            "VC runtime installer"
          ]
        },
        {
          "type": "improved",
          "label": "Improvements",
          "items": [
            "Optimized the interface display by adding separators between tables and other editing areas on the same interface",
            "Adjusted the linked response between latitude settings and orbit inclination in the ground track interface of the orbit generation wizard",
            "Fixed the issue where clicking outside the color setting window could not hide it after opening it via the object node color button and editing the Alpha channel",
            "Object rename space rules: a single standalone space is not allowed, but spaces can be combined within names",
            "Changed the atmospheric drag perturbation model options in the force model pop-up window of the satellite property interface to match the model options in the advanced settings window for orbit propagation in the maneuver planning propagation segment",
            "Updated the component folder",
            "Updated the secondary development user manual",
            "Added property introductions for Connect Mode scenario, satellite, and SatelliteCollection",
            "Added property introductions for Connect Mode maneuver planning segments",
            "Added interface introductions for the Component Mode satellite maneuver planning class",
            "Updated the examples"
          ]
        },
        {
          "type": "fixed",
          "label": "Bug Fixes",
          "items": [
            "Fixed the issue where the drop-down box style on the main interface was ineffective and the edit box was blank after clicking to select",
            "Fixed translation errors in the collision avoidance module",
            "Fixed the lag when first opening the module main interface caused by the report window adding a dock container initialization in the visibility coverage module",
            "Fixed the crash in sensor-to-sensor visibility calculation",
            "Fixed the inappropriate font size caused by the display percentage setting on Windows",
            "Fixed the crash when right-clicking a SatelliteCollection node to open visibility"
          ]
        }
      ]
    }
  ]
};
