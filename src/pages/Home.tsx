import { Button, Card, Icon } from "@stellar/design-system"
import React from "react"
import { Link } from "react-router-dom"
import { GuessTheNumber } from "../components/GuessTheNumber"
import { labPrefix } from "../contracts/util"
import styles from "./Home.module.css"

const Home: React.FC = () => (
	<div className={styles.Home}>
		<div>
			<h1>Build verifiable financial statements without exposing more than you should.</h1>

			<p>
				Zero-Proof Reserves is a scaffolded Soroban workspace for generating
				cryptographically verifiable, privacy-preserving financial statements
				from Stellar wallet history. This frontend stays intentionally light so
				you can test wallet connections, proof-related contract calls, and
				transaction flow while the cryptography stack evolves.{" "}
				<Link
					to="https://scaffoldstellar.org/docs/intro"
					className="Link Link--primary"
					target="_blank"
				>
					View docs
				</Link>
			</p>
		</div>

		<Card>
			<h2>
				<Icon.File06 size="lg" />
				Scaffold Demo
			</h2>

			<p>
				<strong>Guess The Number:</strong> the sample contract remains in place
				so the wallet flow, generated clients, and debug tooling stay usable
				while the real proof pipeline is being built. Use the{" "}
				<Link
					to="https://scaffoldstellar.org/docs/tutorial/overview"
					className="Link Link--primary"
					target="_blank"
				>
					Scaffold tutorial
				</Link>{" "}
				as a reference if you want to replace the demo client.
			</p>

			<GuessTheNumber />

			<p>Use the existing scaffold references while you prototype the proof flow:</p>

			<nav>
				<Link to="https://github.com/OpenZeppelin/stellar-contracts/tree/main/examples">
					<Button variant="tertiary" size="md">
						OpenZeppelin sample contracts
						<Icon.ArrowUpRight size="md" />
					</Button>
				</Link>
				<Link to="https://github.com/stellar/soroban-examples">
					<Button variant="tertiary" size="md">
						Soroban sample contracts
						<Icon.ArrowUpRight size="md" />
					</Button>
				</Link>
			</nav>
		</Card>

		<Card>
			<h2>
				<Icon.Code02 size="lg" />
				Build the Proof Stack
			</h2>

			<ol>
				<li>Add proof and verification contracts under <code>/contracts</code></li>
				<li>Update or generate the matching TypeScript clients in <code>/src/contracts</code></li>
				<li>Run <code>npm run dev</code> for the local UI and contract watch loop</li>
				<li>Use the Contract Explorer and transaction tools to validate proof behavior</li>
			</ol>

			<p>
				Keep the work safe by testing data boundaries, proof validation, and
				failure paths before merging.{" "}
				<Link
					to="https://developers.stellar.org/docs/build/smart-contracts/getting-started/setup"
					className="Link Link--primary"
				>
					Review Soroban setup docs
				</Link>
				<br />
				Use the issue backlog to stage work by wave: cryptography first, then
				security testing, then integration cleanup.{" "}
				<Link
					to="/debug"
					className="Link Link--primary"
				>
					Open the Contract Explorer
				</Link>
				<br />
				When you are ready to connect a wallet and inspect transactions,{" "}
				<Link
					to={labPrefix()}
					className="Link Link--primary"
				>
					open the Transaction Explorer
				</Link>
			</p>
		</Card>

		<section>
			<Card>
				<Icon.Code02 size="lg" />
				<p>
					Invoke your smart contract using the
					<Link to="/debug" className="Link Link--primary">
						Contract Explorer
					</Link>
				</p>
			</Card>

			<Card>
				<Icon.SearchLg size="lg" />
				<p>
					Browse your local transactions with the
					<Link to={labPrefix()} className="Link Link--primary">
						Transaction Explorer
					</Link>
				</p>
			</Card>
		</section>
	</div>
)

export default Home
