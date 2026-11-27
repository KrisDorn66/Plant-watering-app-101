# Business case

Your prototype shows *what* the product looks like. This document explains *why* it could become a business. Answer in your own words and refer to course concepts by name. See the term project brief on Moodle for length and grading.

## 1. The idea

- **Customer:** Who exactly is it for?
Help Wheels connects S.T.F.X students who need to get somewhere without a car
with willing drivers. Our first customer is a student who lives 12+ hours from
Antigonish and can't afford a car or a flight home. Today their options are
poor: the bus only runs on certain days and takes longer, taxis are far too
expensive for long trips, and friends can cover a grocery run. In the Help
Wheels app, riders can see the driver's profile and the car, which matters most
on a long trip with someone they don't know. Drivers post one of two ride types.
A "going anyway" ride is cheaper, like friends splitting gas. A "free time"
ride costs more, because the rider pays for gas and the driver's time. Drivers
join because short trips use so little gas that asking a friend for $1 feels
awkward, and guaranteed payment removes that. A student who finds a driver from
their hometown leaving the same day can save hundreds of dollars compared with
airfare. Help Wheels earns money by keeping 20% of each fare charged before the
driver is paid. Once the student network is established, the same platform can
serve seniors needing rides to appointments and the wider Antigonish community,
while taking cars off the road.

## 2. Where IT creates value

Help Wheels changes two parts of the value chain: marketing and sales, and operations. In marketing and sales, the app is a new distribution channel between drivers with empty seats and students who need rides. Today, a student can ask their friends or scroll on Facebook groups, so many drivers and riders never find each other. Help Wheels puts every posted trip in one place, searchable by route and date. That gives students greater reach when looking for rides and finding willing drivers. Another important differentiator: riders can see the driver's profile and car before booking, and the two ride types ("going anyway" and "free time") let drivers set a price that fits their situation. In terms of operations, the app would handle pricing and payment, which would remove the awkwardness of drivers asking friends for gas money, especially for a short trip to the grocery store. In a real version, a driver could set a price, but it would have to fall within the app calculated range, to ensure fair pricing for everyone. Each trip would produce and store data on which routes, dates and times students actually need, such as Christmas trips to the same town. A rider could use Help Wheels to find a driver in minutes instead of days of asking around, or save hundreds compared with airfare, which would make it a faster and more student affordable option. The environmental benefit comes from the same change: when a trip that would have been made with 1 person is shared, fewer cars are on the road.

## 3. Network effects

Does your product get more valuable as more people use it?

Help Wheels is a **Two sided** market: drivers on one side and riders on the other, and it is local to StFX students. Each side makes the app more valuable and useful for the other. Every extra driver adds routes, dates and departure times, which makes it more likely for a rider to find a trip that fits. Every extra rider fills a driver's seat, which matters most on long trips where several people can split the gas and cut the cost for everyone. Without drivers, riders have nothing to book. Without riders, drivers have no reason to post. More users alone is growth, not a network effect, so the value only counts when more users make the match better for the other side. The network is local and route specific. A driver going to Halifax is useless to a student searching for a ride to another town hours away. Each route must reach a minimum number of users before it works, so the network grows route by route, not across the whole campus at once. This creates a cold start problem: an empty app means no trips to book. We would solve it by launching during a high-demand period and starting with drivers. Before Christmas break, we would recruit students already driving home and ask them to post trips early, then open booking to riders heading the same way. Starting with a few popular routes, such as Halifax and the biggest hometown destinations, and evaluating rider and driver experience, is how success will be measured. The limit is that the network shrinks in summer when students leave, and trips to small towns may decrease. But here's where Help Wheels could expand its market to locals. Students who have cars and stay in Antigonish for the summer, can offer rides to seniors who can't drive and don't have rides to appointments. The website shows this on the Explore page, where riders search trips by route and date. 

## 4. Can it be copied? (the moat question)

The Help Wheels website itself is easy to copy. There are ridesharing apps out there and a competitor could build a site like this in a day, so the code is not the advantage. The advantages are the trust within the StFX community, the reputation built inside the app and the local focus. 

**1. StFX community trust.** This is valuable: a student is far more likely to share a 12-hour drive with someone from 
their own campus, and a shared hometown or friend group makes it feel like a chance to meet someone, not a road trip with a 
stranger. It is rare in the sense that it belongs to this specific community, and it is hard to imitate because a company 
from outside cannot replicate trust and community quickly. It is not fully non-substitutable: Facebook groups and word of 
mouth already run on the same trust. And the trust belongs to StFX, not to Help Wheels, so a competitor could launch into 
the same community. The strategy is being first, earning the trust before they do and keeping people coming back.
 
**2. Reputation inside the app.** Ratings, trip history and (in a real version) verified profiles are valuable because they 
let strangers trust each other. They are hard to copy because they only build up with real trips, and they get stronger 
over time. But they are weak at the start, and a competitor with the same features could build its own over time.


**3. Local focus.** A large app like Poparide serves the whole country. Our edge is the campus/town-specific routes and the 
later focus on seniors' appointments, which large apps are unlikely to prioritize. It is valuable and rare, but a funded 
competitor could target StFX if it saw the demand.

**Our biggest weakness is leakage.** Once a rider and driver have matched, nothing stops them from paying cash next time and skipping our 20%. If that spreads, revenue disappears and the app will go under. We would respond by making the app worth staying on: ratings and trip history that only exist inside the app. We would refund the rider if the driver cancels, and points collected through trips can be used for a cheaper ride, or drivers to charge a higher price based on their status. This reduces the risk but does not remove it.
 
A well-funded competitor could copy our features in weeks, but not the trust of the StFX community. Our advantage is real but moderate, and it depends on moving first, playing to the values of the community, and keeping people coming back.


## 5. Cloud and operations
A real version of Help Wheels would not run on its own servers. It would use cloud services for each need listed in my log's "real version" table.
 
- User accounts and student eligibility:SaaS, such as Auth0 or Firebase Authentication, to handle logins and check StFX email addresses.
- Payments and driver payouts: SaaS, such as Stripe, since handling card data ourselves would be a security and legal risk.
- Database and hosting: PaaS, such as Render or Firebase, so a small team does not have to manage servers.
- Maps and route matching: SaaS, such as the Google Maps API.
- Driver licence verification and background checks: a third-party SaaS verification service.

The riskiest dependency is payments, because our 20% revenue passes through it. If the provider failed or raised its fees, we could not collect or pay out, and the fees could eat into our net income. We would reduce this by keeping payment logic separate in the app so we can switch providers, and by building the fee into the fare so a price increase does not make a ride unprofitable. 


## 6. Risks and ethics
**Rider and driver safety:** Strangers share long drives, and seniors could join later. In a real version, every student would need to provide their StFX email along with a passport, and 2 pieces of government ID to scan while making an account, and drivers would need a verified licence and a rider rating history, as listed in my log. As Help Wheels expands to other users, not just students, riders would need to provide a passport, 2 pieces of government ID and a way to contact them. With more development, this will become more precise. All users would also sign a waiver. A waiver does not remove the risk, so it works alongside verification and reviews, not instead of them.
 
**Data:** We would hold only trip data (route, date and time) and delete it after a set period. Even this reveals when someone is away from home, so riders' exact home addresses would never be shown to other users, only a pickup area.
 
**Insurance and legal:** Drivers paid per ride may not be covered by their personal car insurance. We could investigate how Uber insures its drivers and learn from their policies. So, Help Wheels would need to develop its own coverage or rules limiting rides to cost-sharing before launching. In a real-life version, looking through insurance policies, Nova Scotian and Canadian laws is a must. The insurance will be different for “going anyway” and “free time” rides, so this needs to be considered. 


**AI use** I used Claude to develop my reasoning and ideas, give feedback on my drafts, improve draft wording (which I rewrote), and make editing, grammar, and wording suggestions. I used GitHub Copilot to build my website, update my project log with sessions, what worked and what didn't and how it was fixed, and what a real version would need.   
