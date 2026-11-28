
import SEO from "../components/SEO";

export default function Adhesion() {
    return (
        <main className="max-w-5xl mx-auto px-6 py-12">

            <SEO
                title="Adhérer à Imagin’Elles – Association pour les femmes"
                description="Envie de rejoindre Imagin’Elles ? Découvrez comment adhérer à cette association pour les femmes dans le Pays de Lorient et participer à ses activités et rencontres."
            />

            <h1 className="text-4xl md:text-5xl font-bold text-center text-purple-700 mb-8">
                Rejoindre Imagin’Elles
            </h1>

            <div className="bg-gray-200 rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl dark:text-gray-500 font-semibold mb-4">
                    Comment adhérer ?
                </h2>

                <p className="text-gray-700 mb-4">
                    L'association est ouverte aux femmes cisgenres et transgenres.
                </p>

                <p className="text-gray-700 mb-4">
                    Pour rejoindre Imagin’Elles, il est nécessaire d'adhérer aux statuts de l'association,
                    de participer à une rencontre d'accueil et de s'acquitter de la cotisation annuelle,
                    dont le montant est fixé lors de l'assemblée générale.
                </p>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-8">
                    <a
                        href="/statuts-imaginelles.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-purple-700 hover:text-purple-900 font-medium transition-colors"
                    >
                        📄 Consulter les statuts de l’association
                    </a>

                    <a
                        href="/RI-imaginelles.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-purple-700 hover:text-purple-900 font-medium transition-colors"
                    >
                        📄 Consulter le règlement intérieur de l'association
                    </a>
                </div>

                <p className="text-gray-700 mb-8">
                    Vous êtes prête à nous rejoindre ?
                    Vous pouvez finaliser directement votre adhésion en ligne via HelloAsso.
                </p>

                <div className="flex justify-center">
                    <a
                        href="https://www.helloasso.com/associations/imagin-elles/adhesions/adhesion-imaginelles-bzh-2026-2027-1"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 bg-purple-700 hover:bg-purple-800 text-white px-8 py-3 rounded-full transition w-full md:w-auto"
                    >
                        J'adhère via HelloAsso
                    </a>
                </div>
            </div>
        </main>
    );
}
