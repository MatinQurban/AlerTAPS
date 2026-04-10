import SiteHeader from "../components/SiteHeader";

const Devlog = () => {
  const completed = `

----- From the test group: -----
- [x] "Zooming in past 20 is buggy, map stops working; entire screen turns white" adjust maxZoom to 19 and give native max property.
- [x] "No option for the regular white TAPs SUV" Added.
- [x] "Not able to report from the coastal campus" Added coastal campus view and bounds.
- [x] Light mode option
- [x] "Buttons hard to reach on mobile" Updated positioning of buttons to be more accessible on mobile.
- [x] "Some kind of personal location would help to understand where I'm standing" Added a small blue dot with an accuracy ring that represents the user's current gps location.
- [x] Instructions panel
- [x] Map snaps and acts weird at certain zoom levels; adjusted campus bounds to be more ammenable to mobile
- [x] "Something to tell me which parking lot they're in" Added text box to each reports info drawer that shows the lot name.
- [x] recent reports; list of reports; show recent activity; etc etc; Added report panel to the bottom left
- [ ! ] "Notifications" -- current quest
- [x] Map Laggy in app mode - cache tiles and markers in app memory so they don't have to be reloaded every time.
- [x] Geolocation request errors (especially on pwa mode!!) - changed how geolocation is requested (promise + await mitigation); added error handling
--------------------------------

- [x] Campus-locked map + bounds validation (initial)
- [x] UI is poopyfart, do it better. (AI helped me here a ton icl, design is hard. solicit feedback)
- [x] Menu for forms/search/details
- [x] High-contrast dark sigma mode (HSL slate-900 / amber-500, CartoDB map texture? Solicit feedback on this)
- [x] simple user identity system (do it kinda like wizard101; random first name from list, random last name from list)
- [x] Soft marker placement bounds, prevents placing markers outside campus area (like in fkn Tahiti, that was a headache. don't ask).
- [x] Delete reports, only can be done by person who submitted the report
- [x] Search function... kinda
- [x] More mobile friendly UI/responsive design
- [x] Marker clustering at lower zoom levels.. added "report here as well" to still allow users to report on the same area as other markers.
- [x] Convert “Sighted at {LAT, LONG}” to “Sighted at {Lot Name}." (eg: "Sighted at East Remote") Can still have lat long but want to make it user friendlier. 
      Created bounding boxes of lots. If report is outside the box, “sighed *near* {lot name}" (eg: "sighed *near* East Remote")
- [x] Recent Report panel on the bottom: show recent activity / history; information about the reports in the area in a list chungus.
- [x] User rate limits: stopped the worry of "a troll bust all over the map with like 10 morbillion reports at once"
- [x] PWA mode! now you can "install" the website as an app on your phone and use it from the homescreen.. notifications are very close.
- [x] QOL: Added an "Enable Location" button. So now it doesn't auto ask the user for their location right as the page loads. "Thanks for the popup right as I loaded the page"

`;

  const todo = `
- Better marker UI, rn its just the alarm emoji lmfao (make custom SVG, category colors)

- [x] Marker clustering at lower zoom levels.. either consolidate or don't allow clicks of others' markers

- [x] Report details menu on the side: show recent activity / history

- Improve search

- Figure out why the logo is broken

- Add user inputted pictures? On top of type/location/timestamp, might help with trustworthiness if ppl see the TAPS car on the report.

- Forum on the contact/feedback page so people can interact with eachothers ideas' (maybe only for the test group)

- [x] Probably not smart putting this here but add security limits; don't let a troll bust all over the map with like 10 morbillion reports at once

- Notifications using PWA and firebase cloud messaging cross capabilities. Will only be available on app version.
      - User guide on how to get the app version / bookmark and add to homescreen (PWA Mode). 

      - Non-app vesrion? Either web push notifications or external platform (phone nm, email, discord server? , 'ntfy' group notifications notifications.
`;

  const ideas = `
- [ kinda done?.. x ]Figure out how to turn this into an app, nobody wants to go to a website to do this, should be mobile/phone accessible. Make website/app sync
      - If users want a real iOS/Android app, ai says "Capacitor" is a useful wrapper that will let me keep most of the code the same. For App store fees 100 buckaroos per year... add a donate button? D'x

- Scrape social media for taps reports and auto report on the site?

- Gamification/Socialization; If people find a report is more/less trustworthy they can upvote it, maybe have gradient colors based on trustworthiness score. Rank trustworthy reporters (comes later if I decide to make ppl log in)

- Map is hard to read, highlight parking structures or add an indicator somehow
    - [x] Convert “Sighted at {LAT, LONG}” to “Sighted at East Remote”. Can still have lat long but want to make it user friendlier. Create bounding boxes of lots? If report is outside the box, “sighed *near* east remote”

- Figure out a better identity/user system. I don't want to make people login, but I also don't want 100% anonymous posts. Pseudo name for each person? Auto-generate? How would I keep track of people if they don't tie themselves to an account? Is this how cookies work? More research required.

- Far Future: PREDICTION!!! ML implementation? predict next location of TAPS officers based on previous paths (thought process being when they are at your lot it's already too late).. how tf would I even start on this. Need lots of data.
`;

  return (
    <div className="min-h-screen bg-[hsl(222_47%_11%)] text-white">
      <SiteHeader showSearch={false} />
      <main className="pt-20 px-4 mx-auto max-w-3xl">
        <h1 className="text-2xl font-extrabold tracking-tight">DevNotes</h1>
        <p className="mt-2 text-sm text-white/70 leading-relaxed">
          Features, notes, thoughts, ideas, etc. feedback welcome.
        </p>
        <section className="mt-6 space-y-6">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-white/60">
              Completed
            </h2>
            <pre
              className="mt-2 p-4 rounded-2xl bg-white/5 border border-white/10 overflow-auto text-[13px] text-white/80 leading-relaxed font-mono"
              style={{ whiteSpace: "pre-wrap" }}
            >
              {completed}
            </pre>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-white/60">
              TODO / In Progress
            </h2>
            <pre
              className="mt-2 p-4 rounded-2xl bg-white/5 border border-white/10 overflow-auto text-[13px] text-white/80 leading-relaxed font-mono"
              style={{ whiteSpace: "pre-wrap" }}
            >
              {todo}
            </pre>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-white/60">
              Ideas
            </h2>
            <pre
              className="mt-2 p-4 rounded-2xl bg-white/5 border border-white/10 overflow-auto text-[13px] text-white/80 leading-relaxed font-mono"
              style={{ whiteSpace: "pre-wrap" }}
            >
              {ideas}
            </pre>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Devlog;

