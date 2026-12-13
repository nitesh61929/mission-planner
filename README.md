# Mission Planner

A small app to plan missions on a map. You create a mission, click the map to add waypoints, and the app draws the route between them.

Live: https://mission-planner-orpin.vercel.app/

Built with React, TypeScript, Vite and Mapbox GL JS.

## Running it locally

You need Node 22.13 or newer and a Mapbox public token.

```bash
git clone https://github.com/nitesh61929/mission-planner.git
cd mission-planner
npm ci
cp .env.example .env
```

Open `.env`, add your token to `VITE_MAPBOX_TOKEN`, then run:

```bash
npm run dev
```

Other commands:

```bash
npm test
npm run lint
npm run build
```

## How to use it

- Type a name and create a mission.
- Click the map to add waypoints. Drag a marker to move it.
- Delete a waypoint from the list in the panel.
- Press Save to keep your changes, or Reset changes to go back.
- On a phone the panel sits at the bottom, and you can hide it to see more of the map.

## Decisions and assumptions

- Edits don't save on their own. I keep a draft copy and compare it with the saved one, so the app always knows if there are unsaved changes.
- If you try to leave with unsaved changes, the app asks first.
- Missions are stored in `localStorage`, so they stay in one browser only.
- The brief didn't ask for rename or delete mission. I added both, because without them a mistake stays forever.
- Rename waits for Save like other edits. Delete happens right away, after a confirmation.
- Mission names can be up to 60 characters.

## Code structure

- `src/features/missions` has the mission components, state and storage.
- `src/components/MapView` has the map. It gets waypoints as props and reports clicks and drags back.
- `src/hooks` has shared hooks. The inline confirm used for deleting and leaving lives here.
- `src/utils` has small helpers.

State is a `useReducer` shared through Context. I didn't add a state library because the app is small. No map objects are kept in state.

Tests cover the reducer, the storage and the unsaved changes check. I didn't test the map.

## What I'd improve

- Add a place search. Right now you have to pan and zoom to reach a location.
- Placing and dragging waypoints needs a mouse or touch. There's no keyboard way yet.
- Restrict the Mapbox token to the live URL. Mapbox needs a payment method for that, which I didn't add.
- If the stored data gets damaged, the app shows an empty list and the next save overwrites it. I'd keep a backup and show a message.
- Reorder waypoints.
- Load the map library separately so the first load is smaller.
- Markers that sit very close can have overlapping touch areas.
