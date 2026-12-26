import { Head, Wipe } from "./parts";

export function Rooms() {
  return (
    <section id="rooms" className="wrap mi-sec">
      <Head lines={["Three rooms"]} />
      <div className="mi-rooms">
        <figure><Wipe src="rack" alt="Black power rack with a red bench" sizes="(max-width: 820px) 100vw, 58vw" /><figcaption><h3>Strength</h3><p>Four racks, calibrated plates, chalk allowed. Dumbbells from 2.5 to 40 kg.</p></figcaption></figure>
        <figure><Wipe src="tread-w" alt="Treadmill with red side rails" from="right" sizes="(max-width: 820px) 100vw, 42vw" /><figcaption><h3>Cardio</h3><p>Eight treadmills, four bikes, two rowers.</p></figcaption></figure>
        <figure><Wipe src="mat-w" alt="Rolled mat and red kettlebell" from="bottom" sizes="(max-width: 820px) 100vw, 42vw" /><figcaption><h3>Studio</h3><p>Yoga, HIIT, boxing and Zumba.</p></figcaption></figure>
      </div>
    </section>
  );
}
