import SEO from "../components/SEO";
import { useMemo, useState } from "react";
import ActivityCard from "../components/ActivityCard";
import ActivityModal from "../components/ActivityModal";

import { activities } from "../data/activities";

export default function Archives() {

    const [selectedActivity, setSelectedActivity] = useState(null);

    // 📅 date du jour normalisée
    const today = useMemo(() => {
        const d = new Date();
        d.setHours(0, 0, 0, 0);
        return d;
    }, []);

    // 📦 filtrage des activités passées
    const archivedActivities = activities
        .filter((activity) => {
            const dateFin = new Date(
                `${activity.dateFin || activity.date}T00:00:00`
            );
            return dateFin >= today;
        })
        .sort((a, b) => new Date(b.date) - new Date(a.date)); // du plus récent au plus ancien

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 px-6 py-10">

            <SEO
                title="Archives des activités – Imagin’Elles"
                description="Retrouvez les activités, sorties et rencontres passées organisées par Imagin’Elles pour les femmes dans le Pays de Lorient."
            />

            {/* HEADER */}
            <section className="py-12 text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-purple-700 mb-4">
                    Archives des activités
                </h1>

                <p className="max-w-2xl mx-auto text-lg text-gray-700 dark:text-gray-300">
                    Retrouvez ici les événements passés de l’association Imagin’Elles.
                </p>
            </section>

            {/* Grid */}
            <section className="pb-16 max-w-6xl mx-auto">
                {archivedActivities.length > 0 ? (
                    <div className="grid md:grid-cols-3 gap-6">
                        {archivedActivities.map((activity) => (
                            <ActivityCard
                                key={activity.id}
                                {...activity}
                                onClick={() => setSelectedActivity(activity)}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-gray-500 dark:text-gray-400">
                        Aucune archive pour le moment.
                    </div>
                )}
                {/* Modal */}
                <ActivityModal
                    activity={selectedActivity}
                    onClose={() => setSelectedActivity(null)}
                />
            </section>
        </div>
);
}