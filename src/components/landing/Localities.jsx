import { MapPin, TrendingUp } from 'lucide-react'
import styles from './Localities.module.css'

const localities = [
  { name: 'Baner',          props: '1,240+', trend: '+8%',  img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&q=70' },
  { name: 'Kothrud',        props: '980+',   trend: '+5%',  img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&q=70' },
  { name: 'Wakad',          props: '860+',   trend: '+11%', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=70' },
  { name: 'Hinjewadi',      props: '1,080+', trend: '+14%', img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400&q=70' },
  { name: 'Koregaon Park',  props: '620+',   trend: '+4%',  img: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=400&q=70' },
  { name: 'Viman Nagar',    props: '740+',   trend: '+7%',  img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=70' },
]

export default function Localities() {
  return (
    <section className={`section-pad ${styles.section}`}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <span className={`badge badge-navy`}>Explore Pune</span>
            <h2 className={styles.title}>Top Localities</h2>
            <p>Discover properties in Pune's most sought-after neighbourhoods.</p>
          </div>
          <button className="btn btn-outline">View All Localities</button>
        </div>

        <div className={styles.grid}>
          {localities.map(loc => (
            <div key={loc.name} className={`card card-hover ${styles.card}`}>
              <div className={styles.imgWrap}>
                <img src={loc.img} alt={loc.name} loading="lazy" />
                <div className={styles.imgOverlay} />
                <span className={styles.cardName}>{loc.name}</span>
              </div>
              <div className={styles.cardBody}>
                <div className={styles.cardInfo}>
                  <span className={styles.propCount}>
                    <MapPin size={12} /> {loc.props} properties
                  </span>
                  <span className={styles.trend}>
                    <TrendingUp size={12} /> {loc.trend}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
